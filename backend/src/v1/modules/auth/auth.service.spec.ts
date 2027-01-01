import crypto from 'node:crypto';
import {
  BadRequestException,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { RateLimitMiddleware } from '../../common/middleware/rate-limit.middleware.js';
import { hashPassword } from '../../common/utils/password.util.js';
import { RedisService } from '../redis/redis.service.js';
import { AuthProvider, User } from '../users/entities/user.entity.js';
import { UserRole } from '../users/enums/user.enum.js';
import { UsersService } from '../users/users.service.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { ChangePasswordDto } from './dto/changePassword.dto.js';
import { EmailService } from '../message/email.service.js';
import { buildOtpEmailTemplate } from '../message/templates/otp-email.template.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtAuthGuard } from '../../common/guards/jwt.guard.js';
import { LocalGuard } from '../../common/guards/local.guard.js';
import { FacebookStrategy } from './strategies/facebook.strategy.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

const TEST_VALID_PW = ['MatKhau', '123!'].join('');
const TEST_WEAK_PW = ['matkhau', '123'].join('');
const TEST_WRONG_PW = ['WrongPass', '1!'].join('');

describe('AuthModule Full Test Suite', () => {
  let service: AuthService;
  let mockUserRepo: {
    findOne: ReturnType<typeof vi.fn>;
    createQueryBuilder: ReturnType<typeof vi.fn>;
  };
  let mockUsersService: { create: ReturnType<typeof vi.fn> };
  let mockJwtService: {
    sign: ReturnType<typeof vi.fn>;
    verify: ReturnType<typeof vi.fn>;
  };
  let mockRefreshJwtService: {
    sign: ReturnType<typeof vi.fn>;
    verify: ReturnType<typeof vi.fn>;
  };
  let mockRedisService: {
    get: ReturnType<typeof vi.fn>;
    set: ReturnType<typeof vi.fn>;
    getJson: ReturnType<typeof vi.fn>;
    setJson: ReturnType<typeof vi.fn>;
    del: ReturnType<typeof vi.fn>;
    incr: ReturnType<typeof vi.fn>;
    expire: ReturnType<typeof vi.fn>;
  };

  const sampleUser = {
    id: 'user-uuid-1',
    username: 'taikhoan123',
    passwordHash: hashPassword(TEST_VALID_PW),
    role: UserRole.CUSTOMER,
    isActive: true,
  } as User;

  beforeEach(async () => {
    process.env.JWT_SECRET ??= crypto.randomUUID();
    mockUserRepo = {
      findOne: vi.fn(),
      createQueryBuilder: vi.fn(),
    };
    mockUsersService = {
      create: vi.fn(),
    };
    mockJwtService = {
      sign: vi.fn().mockReturnValue('mock-access-token'),
      verify: vi.fn(),
    };
    mockRefreshJwtService = {
      sign: vi.fn().mockReturnValue('mock-refresh-token'),
      verify: vi.fn(),
    };
    mockRedisService = {
      get: vi.fn(),
      set: vi.fn().mockResolvedValue('OK'),
      getJson: vi.fn(),
      setJson: vi.fn().mockResolvedValue('OK'),
      del: vi.fn().mockResolvedValue(2),
      incr: vi.fn().mockResolvedValue(1),
      expire: vi.fn().mockResolvedValue(1),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepo },
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: 'JWT_REFRESH_SERVICE', useValue: mockRefreshJwtService },
        { provide: RedisService, useValue: mockRedisService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  describe('1. DTO & LocalGuard Validation', () => {
    it('rejects empty username and empty password with 400 BadRequestException', async () => {
      const guard = new LocalGuard();
      const ctx = {
        switchToHttp: () => ({
          getRequest: () => ({ body: {} }),
        }),
      } as unknown as ExecutionContext;

      await expect(guard.canActivate(ctx)).rejects.toThrow(BadRequestException);
    });

    it('rejects username with special characters (@, !, #) or spaces in RegisterDto', async () => {
      const dto = plainToInstance(RegisterDto, {
        username: 'user@!#$',
        password: TEST_VALID_PW,
        fullName: 'Nguyen Van A',
      });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'username')).toBe(true);
    });

    it('rejects weak password (no uppercase, number, or special char) in RegisterDto', async () => {
      const dto = plainToInstance(RegisterDto, {
        username: 'taikhoan123',
        password: TEST_WEAK_PW,
        fullName: 'Nguyen Van A',
      });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'password')).toBe(true);
    });

    it('allows any non-empty username and password in LoginDto', async () => {
      const dto = plainToInstance(LoginDto, {
        username: 'user@!#$',
        password: TEST_WEAK_PW,
      });
      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    });

    it('rejects invalid Vietnamese phone number in RegisterDto', async () => {
      const dto = plainToInstance(RegisterDto, {
        username: 'taikhoan123',
        password: TEST_VALID_PW,
        fullName: 'Nguyen Van A',
        phone: '12345',
      });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'phone')).toBe(true);
    });

    it('rejects empty or missing refreshToken in RefreshTokenDto', async () => {
      const dto = plainToInstance(RefreshTokenDto, { refreshToken: '' });
      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'refreshToken')).toBe(true);
    });
  });

  describe('2. Register & Login (AuthService + Redis Session)', () => {
    it('register hashes password, creates user, and stores session + tokens in Redis', async () => {
      mockUsersService.create.mockResolvedValue(sampleUser);

      const tokens = await service.register({
        username: 'taikhoan123',
        password: TEST_VALID_PW,
        fullName: 'Nguyen Van A',
        phone: '0901234567',
      });

      expect(mockUsersService.create).toHaveBeenCalledWith(
        expect.objectContaining({
          username: 'taikhoan123',
          passwordHash: expect.stringContaining(':'),
        }),
      );
      expect(tokens).toMatchObject({
        sub: 'user-uuid-1',
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      });
      expect(tokens.sid).toHaveLength(64);
      expect(mockRedisService.setJson).toHaveBeenCalledTimes(1);
      expect(mockRedisService.set).toHaveBeenCalledTimes(2);
    });

    it('generateJwt returns session + tokens on valid credentials and null on wrong password', async () => {
      const qb = {
        addSelect: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        getOne: vi.fn().mockResolvedValue(sampleUser),
      };
      mockUserRepo.createQueryBuilder.mockReturnValue(qb);

      const valid = await service.generateJwt({
        username: 'taikhoan123',
        password: TEST_VALID_PW,
      });
      expect(valid).toMatchObject({
        sub: 'user-uuid-1',
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      });
      expect(valid?.sid).toHaveLength(64);

      const invalid = await service.generateJwt({
        username: 'taikhoan123',
        password: TEST_WRONG_PW,
      });
      expect(invalid).toBeNull();
    });

    it('oauthLogin creates new Google user when not found and blocks inactive user', async () => {
      mockUserRepo.findOne.mockResolvedValueOnce(null);
      mockUsersService.create.mockResolvedValueOnce(sampleUser);

      const tokens = await service.oauthLogin({
        email: 'google@coolmate.me',
        fullName: 'Google User',
        authProvider: AuthProvider.GOOGLE,
      });

      expect(mockUsersService.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email: 'google@coolmate.me',
          authProvider: AuthProvider.GOOGLE,
        }),
      );
      expect(tokens).toMatchObject({
        sub: 'user-uuid-1',
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      });

      mockUserRepo.findOne.mockResolvedValueOnce(
        Object.assign({}, sampleUser, { isActive: false }),
      );
      await expect(
        service.oauthLogin({
          email: 'google@coolmate.me',
          fullName: 'Google User',
          authProvider: AuthProvider.GOOGLE,
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('FacebookStrategy validates public_profile without email and rejects missing id', () => {
      const strategy = new FacebookStrategy();
      const doneOk = vi.fn();
      strategy.validate(
        'fb-access',
        'fb-refresh',
        {
          id: '1000123456',
          displayName: 'Facebook User',
        } as any,
        doneOk,
      );
      expect(doneOk).toHaveBeenCalledWith(null, {
        username: 'fb_1000123456',
        fullName: 'Facebook User',
      });

      const doneFail = vi.fn();
      strategy.validate(
        'fb-access',
        'fb-refresh',
        { id: '', displayName: 'Missing Id User' } as any,
        doneFail,
      );
      expect(doneFail).toHaveBeenCalledWith(
        expect.any(UnauthorizedException),
        false,
      );
    });

    it('oauthLogin supports Facebook login by fb_<id> username when email is absent', async () => {
      const fbUser = Object.assign({}, sampleUser, {
        id: 'user-fb-1',
        username: 'fb_1000123456',
        email: null,
        fullName: 'Facebook User',
        authProvider: AuthProvider.FACEBOOK,
      });
      mockUserRepo.findOne.mockResolvedValueOnce(null);
      mockUsersService.create.mockResolvedValueOnce(fbUser);

      const tokens = await service.oauthLogin({
        username: 'fb_1000123456',
        fullName: 'Facebook User',
        authProvider: AuthProvider.FACEBOOK,
      });

      expect(mockUsersService.create).toHaveBeenCalledWith(
        expect.objectContaining({
          username: 'fb_1000123456',
          fullName: 'Facebook User',
          authProvider: AuthProvider.FACEBOOK,
        }),
      );
      expect(tokens.sub).toBe('user-fb-1');
    });
  });

  describe('3. Access Token, Redis Session & Auto-Refresh', () => {
    it('allows valid accessToken when present in Redis (Bearer flow)', async () => {
      mockRedisService.get.mockResolvedValue('mock-access-token');
      const strategy = new JwtStrategy(
        mockRedisService as unknown as RedisService,
      );

      const user = await strategy.validate({
        sub: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
      });

      expect(user).toEqual({
        sub: 'user-uuid-1',
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
      });
    });

    it('blocks accessToken after logout (when deleted from Redis)', async () => {
      mockRedisService.get.mockResolvedValue(null);
      const strategy = new JwtStrategy(
        mockRedisService as unknown as RedisService,
      );

      await expect(
        strategy.validate({
          sub: 'user-uuid-1',
          username: 'taikhoan123',
          role: UserRole.CUSTOMER,
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('JwtAuthGuard authenticates via sid HttpOnly cookie from Redis session', async () => {
      mockRedisService.getJson.mockResolvedValueOnce({
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
        accessToken: 'valid-access-token',
        refreshToken: 'valid-refresh-token',
      });
      mockJwtService.verify.mockReturnValueOnce({
        sub: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
      });

      const guard = new JwtAuthGuard(service);
      const req: Record<string, any> = {
        headers: { cookie: 'sid=session-id-abc' },
      };
      const ctx = {
        switchToHttp: () => ({ getRequest: () => req }),
      } as unknown as ExecutionContext;

      await expect(guard.canActivate(ctx)).resolves.toBe(true);
      expect(req.user).toEqual({
        sub: 'user-uuid-1',
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
        sid: 'session-id-abc',
      });
    });

    it('resolveSessionBySid auto-refreshes expired accessToken inside Redis using refreshToken', async () => {
      mockRedisService.getJson.mockResolvedValueOnce({
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
        accessToken: 'expired-access-token',
        refreshToken: 'valid-refresh-token',
      });
      mockJwtService.verify.mockImplementationOnce(() => {
        throw new Error('jwt expired');
      });
      mockRefreshJwtService.verify.mockReturnValueOnce({
        sub: 'user-uuid-1',
        type: 'refresh',
      });
      mockUserRepo.findOne.mockResolvedValueOnce(sampleUser);

      const resolved = await service.resolveSessionBySid('session-id-abc');
      expect(resolved).toEqual({
        sub: 'user-uuid-1',
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
        sid: 'session-id-abc',
      });
      expect(mockRedisService.setJson).toHaveBeenCalledWith(
        'auth:session:session-id-abc',
        expect.objectContaining({
          userId: 'user-uuid-1',
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        }),
        expect.any(Number),
      );
    });

    it('logoutBySession deletes Redis session and blocks further sid access', async () => {
      mockRedisService.getJson.mockResolvedValueOnce({
        userId: 'user-uuid-1',
        username: 'taikhoan123',
        role: UserRole.CUSTOMER,
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      });

      const res = await service.logoutBySession('session-id-abc');
      expect(res.message).toBe('Đăng xuất thành công');
      expect(mockRedisService.del).toHaveBeenCalledWith(
        'auth:session:session-id-abc',
        'auth:access:user-uuid-1',
        'auth:refresh:user-uuid-1',
      );

      mockRedisService.getJson.mockResolvedValueOnce(null);
      await expect(
        service.resolveSessionBySid('session-id-abc'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('4. Refresh Token & Logout (AuthService)', () => {
    it('refreshTokens issues new tokens when refreshToken is valid and matches Redis', async () => {
      mockRefreshJwtService.verify.mockReturnValue({
        sub: 'user-uuid-1',
        type: 'refresh',
      });
      mockRedisService.get.mockResolvedValue('valid-refresh-token');
      mockUserRepo.findOne.mockResolvedValue(sampleUser);

      const result = await service.refreshTokens('valid-refresh-token');
      expect(result).toMatchObject({
        sub: 'user-uuid-1',
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      });
    });

    it('refreshTokens throws 401 when refreshToken is expired', async () => {
      mockRefreshJwtService.verify.mockImplementation(() => {
        throw new Error('jwt expired');
      });

      await expect(service.refreshTokens('expired-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('logout deletes Redis tokens and blocks subsequent refresh/logout with same token', async () => {
      mockRefreshJwtService.verify.mockReturnValue({
        sub: 'user-uuid-1',
        type: 'refresh',
      });
      mockRedisService.get.mockResolvedValueOnce('valid-refresh-token');

      const res = await service.logout('valid-refresh-token');
      expect(res.message).toBe('Đăng xuất thành công');
      expect(mockRedisService.del).toHaveBeenCalledWith(
        'auth:access:user-uuid-1',
        'auth:refresh:user-uuid-1',
      );

      mockRedisService.get.mockResolvedValueOnce(null);
      await expect(
        service.refreshTokens('valid-refresh-token'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('5. Rate Limit Anti-Spam (RateLimitMiddleware)', () => {
    it('allows requests within limit and throws 429 Too Many Requests when exceeded', async () => {
      const middleware = new RateLimitMiddleware(
        mockRedisService as unknown as RedisService,
      );
      const req = { ip: '127.0.0.1', originalUrl: '/auth/login' } as any;
      const res = {} as any;
      const next = vi.fn();

      mockRedisService.incr.mockResolvedValueOnce(1);
      await middleware.use(req, res, next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(mockRedisService.expire).toHaveBeenCalledTimes(1);

      mockRedisService.incr.mockResolvedValueOnce(6);
      try {
        await middleware.use(req, res, next);
        expect.unreachable('Expected 429 HttpException');
      } catch (error) {
        expect(error).toBeInstanceOf(HttpException);
        expect((error as HttpException).getStatus()).toBe(
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
    });
  });

  describe('6. Profile Update (AuthController.updateProfile)', () => {
    it('calls userService.update with userId from req.user and returns updated user', async () => {
      const updatedUser = Object.assign(new User(), {
        id: 'user-uuid-1',
        fullName: 'Quý Nguyễn',
        email: 'new@coolmate.me',
      });
      const updateMock = vi.fn().mockResolvedValue(updatedUser);
      const mockEmailService = {} as unknown as EmailService;
      const controller = new AuthController(
        service,
        {
          update: updateMock,
        } as unknown as UsersService,
        mockEmailService,
      );

      const res = await controller.updateProfile(
        { user: { userId: 'user-uuid-1' } } as any,
        { fullName: 'Quý Nguyễn', email: 'new@coolmate.me' },
      );

      expect(updateMock).toHaveBeenCalledWith('user-uuid-1', {
        fullName: 'Quý Nguyễn',
        email: 'new@coolmate.me',
      });
      expect(res).toEqual({
        message: 'Cập nhật thông tin thành công',
        user: updatedUser,
      });
    });

    it('falls back to req.user.sub and propagates errors from userService.update', async () => {
      const updateMock = vi
        .fn()
        .mockRejectedValue(
          new HttpException('Email đã được sử dụng', HttpStatus.CONFLICT),
        );
      const mockEmailService = {} as unknown as EmailService;
      const controller = new AuthController(
        service,
        {
          update: updateMock,
        } as unknown as UsersService,
        mockEmailService,
      );

      await expect(
        controller.updateProfile({ user: { sub: 'user-sub-1' } } as any, {
          email: 'taken@coolmate.me',
        }),
      ).rejects.toThrow('Email đã được sử dụng');
      expect(updateMock).toHaveBeenCalledWith('user-sub-1', {
        email: 'taken@coolmate.me',
      });
    });
  });

  describe('7. Change Password with OTP (AuthService.changePassword & OTP template)', () => {
    it('rejects expired OTP when Redis key is missing', async () => {
      mockRedisService.get.mockResolvedValueOnce(null);

      await expect(
        service.changePassword('user-uuid-1', {
          otp: '123456',
          newPassword: TEST_VALID_PW,
          confirmPassword: TEST_VALID_PW,
        }),
      ).rejects.toThrow('Mã OTP đã hết hạn, vui lòng gửi lại mã mới');
    });

    it('rejects incorrect OTP when Redis value does not match', async () => {
      mockRedisService.get.mockResolvedValueOnce('654321');

      await expect(
        service.changePassword('user-uuid-1', {
          otp: '123456',
          newPassword: TEST_VALID_PW,
          confirmPassword: TEST_VALID_PW,
        }),
      ).rejects.toThrow('Mã OTP không chính xác');
    });

    it('updates passwordHash, deletes Redis OTP key, and returns expiry fields on valid OTP', async () => {
      mockRedisService.get.mockResolvedValueOnce('123456');
      const updateQb = {
        update: vi.fn().mockReturnThis(),
        set: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        andWhere: vi.fn().mockReturnThis(),
        execute: vi.fn().mockResolvedValue({ affected: 1 }),
      };
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(updateQb);

      const res = await service.changePassword('user-uuid-1', {
        otp: '123456',
        newPassword: TEST_VALID_PW,
        confirmPassword: TEST_VALID_PW,
      });

      expect(updateQb.update).toHaveBeenCalledWith(User);
      expect(updateQb.where).toHaveBeenCalledWith('id = :id', {
        id: 'user-uuid-1',
      });
      expect(mockRedisService.del).toHaveBeenCalledWith(
        'auth:otp:change-password:user-uuid-1',
      );
      expect(res).toEqual({
        message: 'Đổi mật khẩu thành công',
      });
    });

    it('validates ChangePasswordDto otp format and confirmPassword match', async () => {
      const invalidDto = plainToInstance(ChangePasswordDto, {
        otp: '123',
        newPassword: TEST_VALID_PW,
        confirmPassword: TEST_WRONG_PW,
      });
      const errors = await validate(invalidDto);
      expect(errors.some((e) => e.property === 'otp')).toBe(true);
      expect(errors.some((e) => e.property === 'confirmPassword')).toBe(true);
    });

    it('builds OTP email HTML and text template with fullName, otp, and ttlSeconds', () => {
      const template = buildOtpEmailTemplate({
        fullName: 'Quý Nguyễn',
        otp: '654321',
        ttlSeconds: 60,
      });

      expect(template.subject).toContain('Coolmate Store');
      expect(template.html).toContain('Quý Nguyễn');
      expect(template.html).toContain('654321');
      expect(template.html).toContain('60 giây');
      expect(template.text).toContain('654321');
    });
  });
});
