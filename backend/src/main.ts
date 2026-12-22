import path from 'node:path';
import { config } from 'dotenv';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import { JsonLoggerService } from './v1/monitoring/logger/json-logger.service.js';
import { isMonitoringEnabled } from './v1/monitoring/monitoring.config.js';

const rootEnvLocal = path.resolve(import.meta.dirname, '../..', '.env.local');
config({ path: [rootEnvLocal, '../.env.local', '.env'] });

async function bootstrap() {
  const monitoringEnabled = isMonitoringEnabled();

  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    ...(monitoringEnabled ? { bufferLogs: true } : {}),
  });

  if (monitoringEnabled) {
    app.useLogger(app.get(JsonLoggerService));
  }

  app.enableShutdownHooks();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Coolmate Store API')
    .setDescription('API documentation for Coolmate E-Commerce')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.PORT_BE) || 3000;
  await app.listen(port);

  if (monitoringEnabled) {
    app.get(JsonLoggerService).logEvent(
      'info',
      'NestJS backend started',
      {
        port,
        swaggerUrl: `http://localhost:${port}/api/docs`,
        healthUrl: `http://localhost:${port}/healthy`,
        metricsUrl: `http://localhost:${port}/metrics`,
      },
      'Bootstrap',
    );
  }
}
await bootstrap();
