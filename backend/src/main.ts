import path from 'node:path';
import { config } from 'dotenv';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';

const rootEnvLocal = path.resolve(import.meta.dirname, '../..', '.env.local');
config({ path: [rootEnvLocal, '../.env.local', '.env'] });

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Coolmate Store API')
    .setDescription('API documentation for Coolmate E-Commerce')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.PORT_BE) || 3001;
  await app.listen(port);
}
await bootstrap();
