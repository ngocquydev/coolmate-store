import {
  Controller,
  Get,
  Headers,
  NotFoundException,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { isMonitoringEnabled } from '../../common/config/monitoring.config.js';
import { MetricsService } from './metrics.service.js';

@ApiTags('Monitoring')
@Controller('metrics')
export class MetricsController {
  constructor(private readonly metricsService: MetricsService) {}

  @Get()
  @ApiOperation({
    summary: 'Expose Prometheus metrics (chỉ hoạt động ở production)',
  })
  @ApiResponse({
    status: 200,
    description: 'Prometheus text exposition metrics',
  })
  @ApiResponse({
    status: 401,
    description: 'Sai hoặc thiếu METRICS_TOKEN khi bảo vệ endpoint',
  })
  @ApiResponse({
    status: 404,
    description: 'Endpoint bị tắt khi không chạy ở môi trường production',
  })
  async getMetrics(
    @Headers('authorization') authorization: string | undefined,
    @Res() res: Response,
  ): Promise<void> {
    if (!isMonitoringEnabled()) {
      throw new NotFoundException(
        'Metrics endpoint is only enabled in production',
      );
    }

    const expectedToken = process.env.METRICS_TOKEN?.trim();
    if (expectedToken && authorization !== `Bearer ${expectedToken}`) {
      throw new UnauthorizedException('Invalid metrics bearer token');
    }

    const metrics = await this.metricsService.getMetrics();
    res.setHeader('Content-Type', this.metricsService.getContentType());
    res.status(200).send(metrics);
  }
}
