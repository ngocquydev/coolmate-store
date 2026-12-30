import { Test, type TestingModule } from '@nestjs/testing';
import { EmailService } from '../message/email.service.js';
import { UsersService } from '../users/users.service.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: vi.fn(),
            generateJwt: vi.fn(),
            refreshTokens: vi.fn(),
            logout: vi.fn(),
            logoutBySession: vi.fn(),
            resolveSessionBySid: vi.fn(),
            getRefreshTtlSeconds: vi.fn().mockReturnValue(604800),
            oauthLogin: vi.fn(),
          },
        },
        {
          provide: UsersService,
          useValue: { findOne: vi.fn(), getProfile: vi.fn() },
        },
        {
          provide: EmailService,
          useValue: { sendEmail: vi.fn(), sendChangePasswordOtp: vi.fn() },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
