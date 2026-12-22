import { Injectable, ServiceUnavailableException } from '@nestjs/common';

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  message: string;
  timestamp: string;
  uptime: number;
}

@Injectable()
export class AppService {
  getActionAPI(): HealthCheckResponse {
    const isHealthy = true;

    if (!isHealthy) {
      throw new ServiceUnavailableException({
        status: 'error',
        message: 'API đang gặp sự cố',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      });
    }

    return {
      status: 'ok',
      message: 'API đang hoạt động',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
