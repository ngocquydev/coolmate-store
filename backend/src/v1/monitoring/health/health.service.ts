import {
  Injectable,
  Optional,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { RedisService } from '../../modules/redis/redis.service.js';
import { getRequestId } from '../context/request-context.js';
import { JsonLoggerService } from '../logger/json-logger.service.js';

export type ComponentHealthStatus = 'up' | 'down' | 'skipped';

export interface ComponentCheckResult {
  status: ComponentHealthStatus;
  latencyMs?: number;
  error?: string;
}

export interface MemoryCheckResult {
  status: 'up';
  heapUsedMB: number;
  heapTotalMB: number;
  rssMB: number;
}

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  message: string;
  timestamp: string;
  uptime: number;
  requestId?: string;
  checks: {
    postgres: ComponentCheckResult;
    redis: ComponentCheckResult;
    memory: MemoryCheckResult;
  };
}

export interface LivenessCheckResponse {
  status: 'ok';
  message: string;
  timestamp: string;
  uptime: number;
}

@Injectable()
export class HealthService {
  constructor(
    @Optional() private readonly dataSource?: DataSource,
    @Optional() private readonly logger?: JsonLoggerService,
    @Optional() private readonly redisService?: RedisService,
  ) {}

  checkLiveness(): LivenessCheckResponse {
    return {
      status: 'ok',
      message: 'API đang hoạt động',
      timestamp: new Date().toISOString(),
      uptime: Number(process.uptime().toFixed(2)),
    };
  }

  async checkReadiness(): Promise<HealthCheckResponse> {
    const [postgres, redis] = await Promise.all([
      this.checkPostgres(),
      this.checkRedis(),
    ]);

    const memory = this.checkMemory();
    const isHealthy = postgres.status !== 'down' && redis.status !== 'down';
    const requestId = getRequestId();

    const payload: HealthCheckResponse = {
      status: isHealthy ? 'ok' : 'error',
      message: isHealthy
        ? 'API đang hoạt động'
        : 'Một hoặc nhiều dịch vụ phụ thuộc đang gặp sự cố',
      timestamp: new Date().toISOString(),
      uptime: Number(process.uptime().toFixed(2)),
      ...(requestId ? { requestId } : {}),
      checks: {
        postgres,
        redis,
        memory,
      },
    };

    if (!isHealthy) {
      this.logger?.logEvent(
        'error',
        'Deep health check failed',
        { postgres, redis },
        'HealthService',
      );
      throw new ServiceUnavailableException(payload);
    }

    return payload;
  }

  private async checkPostgres(): Promise<ComponentCheckResult> {
    if (!this.dataSource) {
      return { status: 'skipped' };
    }

    const start = performance.now();
    try {
      if (!this.dataSource.isInitialized) {
        return {
          status: 'down',
          latencyMs: Number((performance.now() - start).toFixed(2)),
          error: 'DataSource is not initialized',
        };
      }

      await this.dataSource.query('SELECT 1');
      return {
        status: 'up',
        latencyMs: Number((performance.now() - start).toFixed(2)),
      };
    } catch (error) {
      return {
        status: 'down',
        latencyMs: Number((performance.now() - start).toFixed(2)),
        error: error instanceof Error ? error.message : 'PostgreSQL check failed',
      };
    }
  }

  private async checkRedis(): Promise<ComponentCheckResult> {
    if (!this.redisService || !process.env.REDIS_URL?.trim()) {
      return { status: 'skipped' };
    }

    const start = performance.now();
    try {
      const pong: string = await this.redisService.ping();
      if (pong !== 'PONG') {
        return {
          status: 'down',
          latencyMs: Number((performance.now() - start).toFixed(2)),
          error: `Unexpected Redis PING response: ${pong}`,
        };
      }

      return {
        status: 'up',
        latencyMs: Number((performance.now() - start).toFixed(2)),
      };
    } catch (error) {
      return {
        status: 'down',
        latencyMs: Number((performance.now() - start).toFixed(2)),
        error: error instanceof Error ? error.message : 'Redis check failed',
      };
    }
  }

  private checkMemory(): MemoryCheckResult {
    const mem = process.memoryUsage();
    const toMB = (bytes: number): number =>
      Number((bytes / (1024 * 1024)).toFixed(2));

    return {
      status: 'up',
      heapUsedMB: toMB(mem.heapUsed),
      heapTotalMB: toMB(mem.heapTotal),
      rssMB: toMB(mem.rss),
    };
  }
}
