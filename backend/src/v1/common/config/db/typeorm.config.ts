import path from 'node:path';
import {
  ConflictException,
  HttpException,
  InternalServerErrorException,
} from '@nestjs/common';
import { type TypeOrmModuleOptions } from '@nestjs/typeorm';
import { config } from 'dotenv';

const rootEnvLocal = path.resolve(
  import.meta.dirname,
  '../../../../..',
  '.env.local',
);

config({ path: [rootEnvLocal, '../.env.local', '.env'] });

const useSsl = process.env.DB_SSL === 'true';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  ...(process.env.DATABASE_URL
    ? { url: process.env.DATABASE_URL }
    : {
        host: process.env.DB_HOST ?? 'localhost',
        port: Number(process.env.DB_PORT ?? 5432),
        username:
          process.env.DB_USER ?? process.env.POSTGRES_USER ?? 'postgres',
        password:
          process.env.DB_PASSWORD ?? process.env.POSTGRES_PASSWORD ?? '',
        database:
          process.env.DB_NAME ?? process.env.POSTGRES_DB ?? 'coolmate_store',
      }),
  autoLoadEntities: true,
  migrations: ['dist/database/migrations/*.js'],
  synchronize: process.env.NODE_ENV !== 'production',
  ssl: useSsl ? { rejectUnauthorized: false } : false,
};

/** Normalizes TypeORM/PostgreSQL errors into Nest HTTP exceptions across services. */
export function handleDatabaseError(
  error: unknown,
  fallbackMessage: string,
  duplicateMessage = 'Dữ liệu đã tồn tại',
): never {
  if (error instanceof HttpException) {
    throw error;
  }

  const pgCode = (error as { code?: string })?.code;
  if (pgCode === '23505') {
    throw new ConflictException(duplicateMessage);
  }

  throw new InternalServerErrorException(fallbackMessage);
}
