import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import {
  hashPassword,
  verifyPassword,
} from '../../common/utils/password.util.js';
import { AuthProvider, User } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { RedisService } from '../redis/redis.service.js';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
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
    email: string;
    fullName: string;
    authProvider: AuthProvider;
  }): Promise<AuthTokens> {
    const email = data.email.trim().toLowerCase();
    let user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      user = await this.usersService.create({
        email,
        fullName: data.fullName,
        authProvider: data.authProvider,
      });
    } else if (!user.isActive) {
      throw new UnauthorizedException('Tài khoản đã bị khóa');
    }

    return this.issueTokens(user);
  }

  private async issueTokens(user: User): Promise<AuthTokens> {
    const accessToken = this.jwtService.sign({
      sub: user.id,
      username: user.username,
      role: user.role,
    });
    const refreshToken = this.refreshJwtService.sign({
      sub: user.id,
      type: 'refresh',
    });

    const accessTtl = Number(process.env.JWT_ACCESS_TTL_SECONDS) || 3600;
    const refreshTtl = Number(process.env.JWT_REFRESH_TTL_SECONDS) || 604800;

    await Promise.all([
      this.redisService.set(`auth:access:${user.id}`, accessToken, accessTtl),
      this.redisService.set(
        `auth:refresh:${user.id}`,
        refreshToken,
        refreshTtl,
      ),
    ]);

    return { accessToken, refreshToken };
  }
}
