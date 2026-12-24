import { Injectable } from '@nestjs/common';
import {
  Counter,
  Gauge,
  Histogram,
  Registry,
  collectDefaultMetrics,
} from 'prom-client';
import { isMonitoringEnabled } from '../../common/config/monitoring.config.js';

@Injectable()
export class MetricsService {
  private readonly registry: Registry;
  private readonly httpRequestsTotal: Counter<'method' | 'route' | 'status_code'>;
  private readonly httpRequestDurationSeconds: Histogram<
    'method' | 'route' | 'status_code'
  >;
  private readonly httpRequestsInFlight: Gauge;
  private readonly ordersCreatedTotal: Counter<'status'>;
  private readonly redisCacheOperationsTotal: Counter<'operation' | 'result'>;
  private readonly flashSaleEventsTotal: Counter<'result'>;

  constructor() {
    this.registry = new Registry();
    this.registry.setDefaultLabels({
      service: 'backend',
      env: process.env.NODE_ENV ?? 'development',
    });

    const isTestEnv = process.env.VITEST === 'true';
    if (isMonitoringEnabled() && !isTestEnv) {
      collectDefaultMetrics({
        register: this.registry,
        prefix: 'coolmate_',
      });
    }

    this.httpRequestsTotal = new Counter({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests handled by NestJS API',
      labelNames: ['method', 'route', 'status_code'],
      registers: [this.registry],
    });

    this.httpRequestDurationSeconds = new Histogram({
      name: 'http_request_duration_seconds',
      help: 'HTTP request duration in seconds',
      labelNames: ['method', 'route', 'status_code'],
      buckets: [0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
      registers: [this.registry],
    });

    this.httpRequestsInFlight = new Gauge({
      name: 'http_requests_in_flight',
      help: 'Number of HTTP requests currently being processed',
      registers: [this.registry],
    });

    this.ordersCreatedTotal = new Counter({
      name: 'orders_created_total',
      help: 'Total number of orders created by status',
      labelNames: ['status'],
      registers: [this.registry],
    });

    this.redisCacheOperationsTotal = new Counter({
      name: 'redis_cache_operations_total',
      help: 'Total number of Redis cache operations by result (hit/miss/error)',
      labelNames: ['operation', 'result'],
      registers: [this.registry],
    });

    this.flashSaleEventsTotal = new Counter({
      name: 'flash_sale_events_total',
      help: 'Total number of Flash Sale inventory events (reserved/rejected/rollback)',
      labelNames: ['result'],
      registers: [this.registry],
    });
  }

  incInFlight(): void {
    if (!isMonitoringEnabled()) return;
    this.httpRequestsInFlight.inc();
  }

  decInFlight(): void {
    if (!isMonitoringEnabled()) return;
    this.httpRequestsInFlight.dec();
  }

  recordHttpRequest(
    method: string,
    route: string,
    statusCode: number,
    durationSeconds: number,
  ): void {
    if (!isMonitoringEnabled()) return;
    const labels = {
      method: method.toUpperCase(),
      route,
      status_code: String(statusCode),
    };
    this.httpRequestsTotal.inc(labels);
    this.httpRequestDurationSeconds.observe(labels, durationSeconds);
  }

  recordOrderCreated(status: 'success' | 'failed'): void {
    if (!isMonitoringEnabled()) return;
    this.ordersCreatedTotal.inc({ status });
  }

  recordRedisCache(
    operation: 'get' | 'set' | 'del',
    result: 'hit' | 'miss' | 'error',
  ): void {
    if (!isMonitoringEnabled()) return;
    this.redisCacheOperationsTotal.inc({ operation, result });
  }

  recordFlashSaleEvent(result: 'reserved' | 'rejected' | 'rollback'): void {
    if (!isMonitoringEnabled()) return;
    this.flashSaleEventsTotal.inc({ result });
  }

  getContentType(): string {
    return this.registry.contentType;
  }

  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }
}
