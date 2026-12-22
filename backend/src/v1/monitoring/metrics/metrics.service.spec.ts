import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import type { Response } from 'express';
import { MetricsController } from './metrics.controller.js';
import { MetricsService } from './metrics.service.js';

describe('MetricsService & MetricsController', () => {
  const originalNodeEnv = process.env.NODE_ENV;
  let metricsService: MetricsService;
  let metricsController: MetricsController;

  beforeEach(() => {
    delete process.env.METRICS_TOKEN;
    process.env.NODE_ENV = 'production';
    metricsService = new MetricsService();
    metricsController = new MetricsController(metricsService);
  });

  afterEach(() => {
    delete process.env.METRICS_TOKEN;
    if (originalNodeEnv !== undefined) {
      process.env.NODE_ENV = originalNodeEnv;
    } else {
      delete process.env.NODE_ENV;
    }
  });

  it('disables metrics recording and returns 404 outside production', async () => {
    process.env.NODE_ENV = 'development';
    const devMetricsService = new MetricsService();
    const devMetricsController = new MetricsController(devMetricsService);

    devMetricsService.recordHttpRequest('GET', '/healthy', 200, 0.05);
    const output = await devMetricsService.getMetrics();
    expect(output).not.toContain('route="/healthy"');

    const mockRes = {} as unknown as Response;
    await expect(
      devMetricsController.getMetrics(undefined, mockRes),
    ).rejects.toThrow(NotFoundException);
  });

  it('records HTTP and E-Commerce business metrics in production', async () => {
    metricsService.incInFlight();
    metricsService.recordHttpRequest('GET', '/healthy', 200, 0.042);
    metricsService.decInFlight();
    metricsService.recordOrderCreated('success');
    metricsService.recordRedisCache('get', 'hit');
    metricsService.recordFlashSaleEvent('rollback');

    const output = await metricsService.getMetrics();

    expect(output).toContain(
      'http_requests_total{method="GET",route="/healthy",status_code="200",service="backend"',
    );
    expect(output).toContain('http_request_duration_seconds_bucket');
    expect(output).toContain('orders_created_total{status="success"');
    expect(output).toContain(
      'redis_cache_operations_total{operation="get",result="hit"',
    );
    expect(output).toContain('flash_sale_events_total{result="rollback"');
  });

  it('enforces METRICS_TOKEN bearer auth when configured in production', async () => {
    process.env.METRICS_TOKEN = 'secret-scrape-token';

    const setHeader = vi.fn();
    const send = vi.fn();
    const status = vi.fn().mockReturnValue({ send });
    const mockRes = { setHeader, status } as unknown as Response;

    await expect(
      metricsController.getMetrics(undefined, mockRes),
    ).rejects.toThrow(UnauthorizedException);

    await metricsController.getMetrics('Bearer secret-scrape-token', mockRes);
    expect(setHeader).toHaveBeenCalledWith(
      'Content-Type',
      metricsService.getContentType(),
    );
    expect(status).toHaveBeenCalledWith(200);
    expect(send).toHaveBeenCalledWith(expect.any(String));
  });
});
