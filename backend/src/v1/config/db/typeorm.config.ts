import path from 'node:path';
import { config } from 'dotenv';
import { type TypeOrmModuleOptions } from '@nestjs/typeorm';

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
