import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  Optional,
} from '@nestjs/common';
import { Redis } from 'ioredis';
import { MetricsService } from '../../monitoring/metrics/metrics.service.js';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly client: Redis;

  constructor(@Optional() private readonly metricsService?: MetricsService) {
    const redisUrl = process.env.REDIS_URL?.trim() || '';

    this.client = new Redis(redisUrl, {
      lazyConnect: true,
      connectTimeout: 3000,
      commandTimeout: 2000,
      maxRetriesPerRequest: 2,
    });

    this.client.on('error', (err) => {
      this.logger.warn(`Redis connection error: ${err.message}`);
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.client.quit().catch(() => {
      this.client.disconnect();
    });
  }

  getClient(): Redis {
    return this.client;
  }

  async ping(): Promise<string> {
    return this.client.ping();
  }

  async get(key: string): Promise<string | null> {
    return this.withMetric(
      'get',
      () => this.client.get(key),
      (val) => (val !== null ? 'hit' : 'miss'),
    );
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<'OK'> {
    return this.withMetric('set', () =>
      ttlSeconds && ttlSeconds > 0
        ? this.client.set(key, value, 'EX', ttlSeconds)
        : this.client.set(key, value),
    );
  }

  async getJson<T>(key: string): Promise<T | null> {
    const raw = await this.get(key);
    return raw === null ? null : (JSON.parse(raw) as T);
  }

  async setJson(
    key: string,
    value: unknown,
    ttlSeconds?: number,
  ): Promise<'OK'> {
    return this.set(key, JSON.stringify(value), ttlSeconds);
  }

  async del(...keys: string[]): Promise<number> {
    if (keys.length === 0) {
      return 0;
    }
    return this.withMetric('del', () => this.client.del(...keys));
  }

  async incr(key: string): Promise<number> {
    return this.client.incr(key);
  }

  async expire(key: string, ttlSeconds: number): Promise<number> {
    return this.client.expire(key, ttlSeconds);
  }

  async eval(
    script: string,
    numKeys: number,
    ...args: (string | number)[]
  ): Promise<unknown> {
    return this.client.eval(script, numKeys, ...args);
  }

  private async withMetric<T>(
    operation: 'get' | 'set' | 'del',
    fn: () => Promise<T>,
    resolveResult: (value: T) => 'hit' | 'miss' = () => 'hit',
  ): Promise<T> {
    try {
      const result = await fn();
      this.metricsService?.recordRedisCache(operation, resolveResult(result));
      return result;
    } catch (error) {
      this.metricsService?.recordRedisCache(operation, 'error');
      throw error;
    }
  }
}
