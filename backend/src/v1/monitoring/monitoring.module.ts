import {
  Global,
  type MiddlewareConsumer,
  Module,
  type NestModule,
} from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './filters/all-exceptions.filter.js';
import { HealthService } from './health/health.service.js';
import { JsonLoggerService } from './logger/json-logger.service.js';
import { MetricsController } from './metrics/metrics.controller.js';
import { MetricsService } from './metrics/metrics.service.js';
import { isMonitoringEnabled } from '../common/config/monitoring.config.js';
import { HttpObservabilityMiddleware } from '../common/middleware/http-observability.middleware.js';

@Global()
@Module({
  controllers: [MetricsController],
  providers: [
    JsonLoggerService,
    MetricsService,
    HealthService,
    HttpObservabilityMiddleware,
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
  exports: [JsonLoggerService, MetricsService, HealthService],
})
export class MonitoringModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    if (isMonitoringEnabled()) {
      consumer.apply(HttpObservabilityMiddleware).forRoutes('*');
    }
  }
}
