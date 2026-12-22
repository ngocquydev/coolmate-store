import { Injectable } from '@nestjs/common';
import {
  HealthService,
  type HealthCheckResponse,
  type LivenessCheckResponse,
} from './v1/monitoring/health/health.service.js';

export type { HealthCheckResponse, LivenessCheckResponse };

@Injectable()
export class AppService {
  constructor(private readonly healthService: HealthService) {}

  async getActionAPI(): Promise<HealthCheckResponse> {
    return this.healthService.checkReadiness();
  }

  getLiveness(): LivenessCheckResponse {
    return this.healthService.checkLiveness();
  }
}
