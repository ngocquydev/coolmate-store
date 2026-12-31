import { Injectable, Logger, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

const SENSITIVE_KEYS = new Set([
  'password',
  'newPassword',
  'confirmPassword',
  'passwordHash',
  'otp',
  'refreshToken',
  'accessToken',
]);

function sanitizeObject(value: unknown): unknown {
  if (!value || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(sanitizeObject);
  }

  const result: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    result[key] = SENSITIVE_KEYS.has(key) ? '***' : sanitizeObject(val);
  }
  return result;
}

function maskToken(header?: string): string | null {
  if (!header) return null;
  const trimmed = header.trim();
  if (trimmed.length <= 16) return '***';
  return `${trimmed.slice(0, 12)}...${trimmed.slice(-4)}`;
}

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction): void {
    const start = Date.now();
    const { method, originalUrl, query, body } = req;
    const authorization = maskToken(req.headers.authorization);
    const hasCookie = Boolean(req.headers.cookie);

    res.on('finish', () => {
      const durationMs = Date.now() - start;
      const logPayload = {
        method,
        url: originalUrl,
        statusCode: res.statusCode,
        durationMs,
        ip: req.ip,
        query,
        body: sanitizeObject(body),
        authorization,
        hasCookie,
      };
      this.logger.log(`\n${JSON.stringify(logPayload, null, 2)}`);
    });

    next();
  }
}
