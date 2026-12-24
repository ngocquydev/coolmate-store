import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { RedisModule } from '../redis/redis.module.js';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { LocalStrategy } from './strategies/local.strategy.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

@Module({
  imports: [
    RedisModule,
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_SECRET,
        signOptions: {
          expiresIn: (process.env.JWT_EXPIRES_IN ?? '1h') as
            `${number}${'s' | 'm' | 'h' | 'd'}` | number,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    {
      provide: 'JWT_REFRESH_SERVICE',
      useFactory: () =>
        new JwtService({
          secret: process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
          signOptions: {
            expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN ?? '7d') as
              `${number}${'s' | 'm' | 'h' | 'd'}` | number,
          },
        }),
    },
  ],
})
export class AuthModule {}
