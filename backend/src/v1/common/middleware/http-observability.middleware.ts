import crypto from 'node:crypto';
import { Injectable, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { requestContext } from '../../monitoring/context/request-context.js';
import { JsonLoggerService } from '../../monitoring/logger/json-logger.service.js';
import { MetricsService } from '../../monitoring/metrics/metrics.service.js';
import { isMonitoringEnabled } from '../config/monitoring.config.js';

const REQUEST_ID_HEADER = 'x-request-id';

function sanitizeRoutePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0] || '/';
  return withoutQuery
    .replaceAll(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
      ':uuid',
    )
    .replaceAll(/\/\d+(?=\/|$)/g, '/:id');
}

function resolveRouteLabel(req: Request): string {
  const matchedRoute = req.route as { path?: unknown } | undefined;
  if (matchedRoute && typeof matchedRoute.path === 'string') {
    const combined = `${req.baseUrl}${matchedRoute.path}`;
    return combined || '/';
  }
  return sanitizeRoutePath(req.originalUrl || req.url || '/');
}

@Injectable()
export class HttpObservabilityMiddleware implements NestMiddleware {
  constructor(
    private readonly logger: JsonLoggerService,
    private readonly metricsService: MetricsService,
  ) {}

  use(req: Request, res: Response, next: NextFunction): void {
    if (!isMonitoringEnabled()) {
      next();
      return;
    }

    const incomingId = req.header(REQUEST_ID_HEADER)?.trim();
    const requestId =
      incomingId && incomingId.length <= 128
        ? incomingId
        : `req_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`;

    res.setHeader('X-Request-ID', requestId);

    const startTime = process.hrtime.bigint();
    const rawPath = (req.originalUrl || req.url || '/').split('?')[0] || '/';
    const isMetricsScrape = rawPath === '/metrics';

    if (!isMetricsScrape) {
      this.metricsService.incInFlight();
    }

    requestContext.run({ requestId }, () => {
      res.on('finish', () => {
        const elapsedNs = process.hrtime.bigint() - startTime;
        const durationSeconds = Number(elapsedNs) / 1e9;
        const durationMs = Number((durationSeconds * 1000).toFixed(2));

        if (!isMetricsScrape) {
          this.metricsService.decInFlight();
          const routeLabel = resolveRouteLabel(req);
          this.metricsService.recordHttpRequest(
            req.method,
            routeLabel,
            res.statusCode,
            durationSeconds,
          );

          this.logger.logHttp({
            method: req.method,
            path: rawPath,
            route: routeLabel,
            statusCode: res.statusCode,
            durationMs,
            ip: req.ip,
            userAgent: req.header('user-agent'),
          });
        }
      });

      next();
    });
  }
}
