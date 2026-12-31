import { z } from 'zod';

export const envSchema = z.object({
  // App / Server
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT_BE: z.coerce.number().int().positive().default(3000),
  FRONTEND_URL: z.url().default('http://localhost:3001'),
  CORS_ORIGINS: z.string().optional(),

  // Database
  DATABASE_URL: z.url(),

  // Redis
  REDIS_URL: z.url().optional(),

  // JWT
  JWT_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32).optional(),
  JWT_ACCESS_TTL_SECONDS: z.coerce.number().int().positive().default(3600),
  JWT_REFRESH_TTL_SECONDS: z.coerce.number().int().positive().default(604800),

  // Google OAuth2
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GOOGLE_CALLBACK_URL: z.url().optional(),

  // Facebook OAuth2
  FACEBOOK_APP_ID: z.string().optional(),
  FACEBOOK_APP_SECRET: z.string().optional(),
  FACEBOOK_CALLBACK_URL: z.url().optional(),

  // Mail / SMTP
  MAIL_HOST: z.string().default('smtp.gmail.com'),
  MAIL_PORT: z.coerce.number().int().positive().default(587),
  MAIL_SECURE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  MAIL_USER: z.string().optional(),
  MAIL_PASS: z.string().optional(),
  MAIL_FROM_NAME: z.string().default('Coolmate Store'),
  MAIL_FROM_ADDRESS: z.email().optional(),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  return envSchema.parse(config);
}
