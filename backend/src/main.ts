import path from 'node:path';
import { config } from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import { JsonLoggerService } from './v1/monitoring/logger/json-logger.service.js';
import { isMonitoringEnabled } from './v1/common/config/monitoring.config.js';

const rootEnvLocal = path.resolve(import.meta.dirname, '../..', '.env.local');
config({ path: [rootEnvLocal, '../.env.local', '.env'] });

async function bootstrap() {
  const monitoringEnabled = isMonitoringEnabled();

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
    ...(monitoringEnabled ? { bufferLogs: true } : {}),
  });

  if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 'loopback');
  }

  if (monitoringEnabled) {
    app.useLogger(app.get(JsonLoggerService));
  }

  const allowedOrigins = (
    process.env.CORS_ORIGINS ?? 'http://localhost:3001,http://localhost:3000'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  app.enableShutdownHooks();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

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
