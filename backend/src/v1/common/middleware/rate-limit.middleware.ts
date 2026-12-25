import {
  HttpException,
  HttpStatus,
  Injectable,
  type NestMiddleware,
  Optional,
} from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { RedisService } from '../../modules/redis/redis.service.js';

const RATE_LIMIT_MAX = Number(process.env.AUTH_RATE_LIMIT_MAX) || 5;
const RATE_LIMIT_TTL_SECONDS = Number(process.env.AUTH_RATE_LIMIT_TTL) || 60;

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  constructor(@Optional() private readonly redisService?: RedisService) {}

  async use(req: Request, _res: Response, next: NextFunction): Promise<void> {
    if (!this.redisService) {
      next();
      return;
    }

    const ip = req.ip || 'unknown';
    const route = req.originalUrl || req.path || 'auth';
    const key = `auth:ratelimit:${ip}:${route}`;

    const count = await this.redisService.incr(key);
    if (count === 1) {
      await this.redisService.expire(key, RATE_LIMIT_TTL_SECONDS);
    }

    if (count > RATE_LIMIT_MAX) {
      throw new HttpException(
        'Bạn thao tác quá nhanh, vui lòng thử lại sau 1 phút',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    next();
  }
}
