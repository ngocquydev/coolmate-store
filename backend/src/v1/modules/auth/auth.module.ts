import {
  type MiddlewareConsumer,
  Module,
  type NestModule,
  RequestMethod,
} from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { RateLimitMiddleware } from '../../common/middleware/rate-limit.middleware.js';
import { RedisModule } from '../redis/redis.module.js';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from '../../common/guards/jwt.guard.js';
import { FacebookStrategy } from './strategies/facebook.strategy.js';
import { GoogleStrategy } from './strategies/google.strategy.js';
import { LocalStrategy } from './strategies/local.strategy.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { EmailService } from '../message/email.service.js';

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
    JwtAuthGuard,
    LocalStrategy,
    GoogleStrategy,
    FacebookStrategy,
    JwtStrategy,
    EmailService,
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
  exports: [AuthService, JwtAuthGuard],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(RateLimitMiddleware)
      .forRoutes(
        { path: 'auth/login', method: RequestMethod.POST },
        { path: 'auth/register', method: RequestMethod.POST },
      );
  }
}
