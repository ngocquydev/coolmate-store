import { ServiceUnavailableException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { HealthService } from './health.service.js';

describe('HealthService', () => {
  const originalRedisUrl = process.env.REDIS_URL;

  beforeEach(() => {
    delete process.env.REDIS_URL;
  });

  afterEach(() => {
    if (originalRedisUrl !== undefined) {
      process.env.REDIS_URL = originalRedisUrl;
    } else {
      delete process.env.REDIS_URL;
    }
  });

  it('returns healthy response when PostgreSQL responds to SELECT 1', async () => {
    const mockDataSource = {
      isInitialized: true,
      query: vi.fn().mockResolvedValue([{ '?column?': 1 }]),
    } as unknown as DataSource;

    const service = new HealthService(mockDataSource);
    const result = await service.checkReadiness();

    expect(result.status).toBe('ok');
    expect(result.checks.postgres.status).toBe('up');
    expect(result.checks.redis.status).toBe('skipped');
    expect(result.checks.memory.heapUsedMB).toBeGreaterThan(0);
  });

  it('throws 503 ServiceUnavailableException when PostgreSQL query fails', async () => {
    const mockDataSource = {
      isInitialized: true,
      query: vi.fn().mockRejectedValue(new Error('Connection refused')),
    } as unknown as DataSource;

    const service = new HealthService(mockDataSource);

    await expect(service.checkReadiness()).rejects.toThrow(
      ServiceUnavailableException,
    );
  });
});
