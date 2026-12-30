import crypto from 'node:crypto';
import {
  BadRequestException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import {
  hashPassword,
  verifyPassword,
} from '../../common/utils/password.util.js';
import { RedisService } from '../redis/redis.service.js';
import { AuthProvider, User } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { ChangePasswordDto } from './dto/changePassword.dto.js';

export interface AuthTokens {
  sub: string;
  sid: string;
  user: Omit<User, 'passwordHash'>;
  accessToken: string;
  refreshToken: string;
}

export interface RedisSessionData {
  userId: string;
  username: string | null;
  role: string;
  accessToken: string;
  refreshToken: string;
}

export interface ResolvedSessionUser {
  sub: string;
  userId: string;
  username: string | null;
  role: string;
  sid: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    @Inject('JWT_REFRESH_SERVICE')
    private readonly refreshJwtService: JwtService,
    private readonly redisService: RedisService,
  ) {}

  getAccessTtlSeconds(): number {
    return Number(process.env.JWT_ACCESS_TTL_SECONDS) || 3600;
  }

  getRefreshTtlSeconds(): number {
    return Number(process.env.JWT_REFRESH_TTL_SECONDS) || 604800;
  }

  async register(registerDto: RegisterDto): Promise<AuthTokens> {
    const passwordHash = hashPassword(registerDto.password);
    const user = await this.usersService.create({
      username: registerDto.username,
      passwordHash,
      fullName: registerDto.fullName,
      phone: registerDto.phone,
      authProvider: AuthProvider.LOCAL,
    });
    return this.issueTokens(user);
  }

  async generateJwt({
    username,
    password,
  }: LoginDto): Promise<AuthTokens | null> {
    const normalizedUsername = username.trim().toLowerCase();
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.username = :username', { username: normalizedUsername })
      .getOne();

    if (!user || !user.passwordHash || !user.isActive) {
      return null;
    }

    const isPasswordValid = verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return null;
    }

    return this.issueTokens(user);
  }

  async resolveSessionBySid(sid: string): Promise<ResolvedSessionUser> {
    const sessionKey = this.getSessionKey(sid);
    const session =
      await this.redisService.getJson<RedisSessionData>(sessionKey);

    if (!session) {
      throw new UnauthorizedException(
        'Phiên đăng nhập không tồn tại hoặc đã hết hạn',
      );
    }

    try {
      const payload = this.jwtService.verify<{
        sub: string;
        username: string | null;
        role: string;
      }>(session.accessToken);

      return {
        sub: payload.sub,
        userId: payload.sub,
        username: payload.username,
        role: payload.role,
        sid,
      };
    } catch {
      // Access token trong Redis đã hết hạn -> tự động dùng refreshToken trong Redis để cấp mới
      return this.refreshSessionInRedis(sid, session);
    }
  }

  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    let payload: { sub: string; type: string };
    try {
      payload = this.refreshJwtService.verify<{ sub: string; type: string }>(
        refreshToken,
      );
    } catch {
      throw new UnauthorizedException(
        'Refresh token không hợp lệ hoặc đã hết hạn',
      );
    }

    if (payload.type !== 'refresh' || !payload.sub) {
      throw new UnauthorizedException('Refresh token không hợp lệ');
    }

    const storedToken = await this.redisService.get(
      `auth:refresh:${payload.sub}`,
    );
    if (!storedToken || storedToken !== refreshToken) {
      throw new UnauthorizedException(
        'Refresh token đã bị thu hồi hoặc không hợp lệ',
      );
    }

    const user = await this.userRepository.findOne({
      where: { id: payload.sub, isActive: true },
    });
    if (!user) {
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }

    return this.issueTokens(user);
  }

  async logoutBySession(
    sid?: string,
    refreshToken?: string,
  ): Promise<{ message: string }> {
    if (sid) {
      const sessionKey = this.getSessionKey(sid);
      const session =
        await this.redisService.getJson<RedisSessionData>(sessionKey);

      const keysToDelete = [sessionKey];
      if (session?.userId) {
        keysToDelete.push(
          `auth:access:${session.userId}`,
          `auth:refresh:${session.userId}`,
        );
      }

      await this.redisService.del(...keysToDelete);
      return { message: 'Đăng xuất thành công' };
    }

    if (refreshToken) {
      return this.logout(refreshToken);
    }

    throw new UnauthorizedException('Không tìm thấy phiên đăng nhập');
  }

  async logout(refreshToken: string): Promise<{ message: string }> {
    let payload: { sub: string; type?: string };
    try {
      payload = this.refreshJwtService.verify<{ sub: string; type?: string }>(
        refreshToken,
      );
    } catch {
      throw new UnauthorizedException(
        'Refresh token không hợp lệ hoặc đã hết hạn',
      );
    }

    if (payload.type !== 'refresh' || !payload.sub) {
      throw new UnauthorizedException('Refresh token không hợp lệ');
    }

    const storedToken = await this.redisService.get(
      `auth:refresh:${payload.sub}`,
    );
    if (!storedToken || storedToken !== refreshToken) {
      throw new UnauthorizedException(
        'Refresh token đã bị thu hồi hoặc không hợp lệ',
      );
    }

    await this.redisService.del(
      `auth:access:${payload.sub}`,
      `auth:refresh:${payload.sub}`,
    );

    return { message: 'Đăng xuất thành công' };
  }

  async oauthLogin(data: {
    email?: string;
    username?: string;
    fullName: string;
    authProvider: AuthProvider;
  }): Promise<AuthTokens> {
    const email = data.email?.trim().toLowerCase();
    const username = data.username?.trim().toLowerCase();

    if (!email && !username) {
      throw new UnauthorizedException(
        'Không đủ thông tin định danh từ nhà cung cấp OAuth',
      );
    }

    let user: User | null = null;
    if (email) {
      user = await this.userRepository.findOne({ where: { email } });
    }
    if (!user && username) {
      user = await this.userRepository.findOne({ where: { username } });
    }

    if (!user) {
      user = await this.usersService.create({
        email,
        username,
        fullName: data.fullName,
        authProvider: data.authProvider,
      });
    } else if (!user.isActive) {
      throw new UnauthorizedException('Tài khoản đã bị khóa');
    }

    return this.issueTokens(user);
  }

  private async refreshSessionInRedis(
    sid: string,
    session: RedisSessionData,
  ): Promise<ResolvedSessionUser> {
    const sessionKey = this.getSessionKey(sid);
    try {
      const payload = this.refreshJwtService.verify<{
        sub: string;
        type?: string;
      }>(session.refreshToken);
      if (payload.type !== 'refresh' || payload.sub !== session.userId) {
        throw new Error('Invalid refresh payload');
      }
    } catch {
      await this.redisService.del(
        sessionKey,
        `auth:access:${session.userId}`,
        `auth:refresh:${session.userId}`,
      );
      throw new UnauthorizedException(
        'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại',
      );
    }

    const user = await this.userRepository.findOne({
      where: { id: session.userId, isActive: true },
    });
    if (!user) {
      await this.redisService.del(sessionKey);
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }

    const newAccessToken = this.jwtService.sign({
      sub: user.id,
      username: user.username,
      role: user.role,
    });
    const newRefreshToken = this.refreshJwtService.sign({
      sub: user.id,
      type: 'refresh',
    });

    const accessTtl = this.getAccessTtlSeconds();
    const refreshTtl = this.getRefreshTtlSeconds();
    const updatedSession: RedisSessionData = {
      userId: user.id,
      username: user.username,
      role: user.role,
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };

    await Promise.all([
      this.redisService.setJson(sessionKey, updatedSession, refreshTtl),
      this.redisService.set(
        `auth:access:${user.id}`,
        newAccessToken,
        accessTtl,
      ),
      this.redisService.set(
        `auth:refresh:${user.id}`,
        newRefreshToken,
        refreshTtl,
      ),
    ]);

    return {
      sub: user.id,
      userId: user.id,
      username: user.username,
      role: user.role,
      sid,
    };
  }

  private async issueTokens(user: User): Promise<AuthTokens> {
    const sid = crypto.randomBytes(32).toString('hex');
    const accessToken = this.jwtService.sign({
      sub: user.id,
      username: user.username,
      role: user.role,
    });
    const refreshToken = this.refreshJwtService.sign({
      sub: user.id,
      type: 'refresh',
    });

    const accessTtl = this.getAccessTtlSeconds();
    const refreshTtl = this.getRefreshTtlSeconds();
    const sessionData: RedisSessionData = {
      userId: user.id,
      username: user.username,
      role: user.role,
      accessToken,
      refreshToken,
    };

    await Promise.all([
      this.redisService.setJson(
        this.getSessionKey(sid),
        sessionData,
        refreshTtl,
      ),
      this.redisService.set(`auth:access:${user.id}`, accessToken, accessTtl),
      this.redisService.set(
        `auth:refresh:${user.id}`,
        refreshToken,
        refreshTtl,
      ),
    ]);

    const safeUser = Object.assign({}, user) as Omit<User, 'passwordHash'>;
    delete (safeUser as Partial<User>).passwordHash;

    return {
      sub: user.id,
      sid,
      user: safeUser,
      accessToken,
      refreshToken,
    };
  }

  private getSessionKey(sid: string): string {
    return `auth:session:${sid}`;
  }

  private getChangePasswordOtpKey(userId: string): string {
    return `auth:otp:change-password:${userId}`;
  }

  async issueChangePasswordOtp(
    userId: string,
    emailOverride?: string,
  ): Promise<{
    email: string;
    fullName: string | null;
    otp: string;
    ttlSeconds: number;
  }> {
    const user = await this.userRepository.findOne({
      where: { id: userId, isActive: true },
    });
    if (!user) {
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }

    const email = (emailOverride?.trim() || user.email?.trim() || '').toLowerCase();
    if (!email) {
      throw new BadRequestException('Tài khoản chưa có địa chỉ email');
    }

    const ttlSeconds = 60;
    const otp = crypto.randomInt(100000, 1000000).toString();
    await this.redisService.set(
      this.getChangePasswordOtpKey(userId),
      otp,
      ttlSeconds,
    );

    return {
      email,
      fullName: user.fullName,
      otp,
      ttlSeconds,
    };
  }

  async changePassword(
    userId: string,
    dto: ChangePasswordDto,
  ): Promise<{ message: string }> {
    if (dto.newPassword !== dto.confirmPassword) {
      throw new BadRequestException('Mật khẩu xác nhận không khớp');
    }

    const otpKey = this.getChangePasswordOtpKey(userId);
    const storedOtp = await this.redisService.get(otpKey);
    if (!storedOtp) {
      throw new BadRequestException(
        'Mã OTP đã hết hạn, vui lòng gửi lại mã mới',
      );
    }

    if (storedOtp !== dto.otp) {
      throw new BadRequestException('Mã OTP không chính xác');
    }

    const passwordHash = hashPassword(dto.newPassword);
    const result = await this.userRepository
      .createQueryBuilder()
      .update(User)
      .set({ passwordHash })
      .where('id = :id', { id: userId })
      .andWhere('isActive = :isActive', { isActive: true })
      .execute();

    if (!result.affected) {
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }

    await this.redisService.del(otpKey);
    return {
      message: 'Đổi mật khẩu thành công',
    };
  }
}
