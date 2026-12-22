import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  AppService,
  type HealthCheckResponse,
  type LivenessCheckResponse,
} from './app.service.js';

@ApiTags('Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('healthy')
  @ApiOperation({
    summary: 'Deep health check: kiểm tra API, PostgreSQL, Redis và bộ nhớ',
  })
  @ApiResponse({
    status: 200,
    description: 'API và các dịch vụ phụ thuộc hoạt động bình thường',
  })
  @ApiResponse({
    status: 503,
    description: 'PostgreSQL hoặc Redis đang gặp sự cố',
  })
  async getActionAPI(): Promise<HealthCheckResponse> {
    return this.appService.getActionAPI();
  }

  @Get('healthy/live')
  @ApiOperation({
    summary: 'Liveness probe: kiểm tra tiến trình API còn sống',
  })
  @ApiResponse({ status: 200, description: 'Tiến trình API đang chạy' })
  getLiveness(): LivenessCheckResponse {
    return this.appService.getLiveness();
  }
}
