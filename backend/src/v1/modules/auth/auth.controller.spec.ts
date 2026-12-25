import { Test, type TestingModule } from '@nestjs/testing';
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
            getProfile: vi.fn(),
          },
        },
        {
          provide: UsersService,
          useValue: { findOne: vi.fn() },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
