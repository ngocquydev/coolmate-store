import { JwtService } from '@nestjs/jwt';
import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RedisService } from '../redis/redis.service.js';
import { User } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: { findOne: vi.fn() } },
        { provide: UsersService, useValue: { create: vi.fn() } },
        { provide: JwtService, useValue: { sign: vi.fn(), verify: vi.fn() } },
        {
          provide: 'JWT_REFRESH_SERVICE',
          useValue: { sign: vi.fn(), verify: vi.fn() },
        },
        {
          provide: RedisService,
          useValue: { get: vi.fn(), set: vi.fn(), del: vi.fn() },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
