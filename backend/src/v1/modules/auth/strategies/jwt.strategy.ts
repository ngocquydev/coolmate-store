import { Injectable, Optional, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { RedisService } from '../../redis/redis.service.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(@Optional() private readonly redisService?: RedisService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? '',
    });
  }

  async validate(payload: { sub: string; username: string; role: string }) {
    if (this.redisService) {
      const storedAccess = await this.redisService.get(
        `auth:access:${payload.sub}`,
      );
      if (!storedAccess) {
        throw new UnauthorizedException(
          'Phiên đăng nhập đã hết hạn hoặc đã đăng xuất',
        );
      }
    }
    return {
      sub: payload.sub,
      userId: payload.sub,
      username: payload.username,
      role: payload.role,
    };
  }
}
