import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService, type HealthCheckResponse } from './app.service.js';

@ApiTags('Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('healthy')
  @ApiOperation({ summary: 'Kiểm tra trạng thái hoạt động của API' })
  @ApiResponse({ status: 200, description: 'API đang hoạt động bình thường' })
  @ApiResponse({ status: 503, description: 'API đang gặp sự cố' })
  getActionAPI(): HealthCheckResponse {
    return this.appService.getActionAPI();
  }
}
