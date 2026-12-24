import fs from 'node:fs';
import path from 'node:path';
import { Injectable, type LoggerService } from '@nestjs/common';
import { getRequestContext } from '../context/request-context.js';
import { isMonitoringEnabled } from '../../common/config/monitoring.config.js';
import { maskSensitiveData } from './pii-mask.util.js';

export type StructuredLogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'verbose';

const LEVEL_PRIORITY: Record<StructuredLogLevel, number> = {
  fatal: 0,
  error: 1,
  warn: 2,
  info: 3,
  debug: 4,
  verbose: 5,
};

export interface HttpAccessLogEntry {
  method: string;
  path: string;
  route: string;
  statusCode: number;
  durationMs: number;
  ip?: string;
  userAgent?: string;
}

@Injectable()
export class JsonLoggerService implements LoggerService {
  private readonly serviceName = 'backend';
  private readonly envName = process.env.NODE_ENV ?? 'development';
  private readonly minLevel: StructuredLogLevel;
  private readonly writeToFile: boolean;
  private readonly logsDir: string;
  private readonly retentionDays: number;
  private dirEnsured = false;
  private lastCleanupDate = '';

  constructor() {
    const rawLevel = (process.env.LOG_LEVEL ?? 'info').toLowerCase() as StructuredLogLevel;
    this.minLevel = rawLevel in LEVEL_PRIORITY ? rawLevel : 'info';

    this.writeToFile =
      isMonitoringEnabled() && process.env.LOG_TO_FILE !== 'false';
    this.logsDir = path.resolve(process.cwd(), 'logs');
    this.retentionDays = Math.max(1, Number(process.env.LOG_RETENTION_DAYS ?? 14));
  }

  log(message: unknown, context?: string): void {
    this.emit('info', message, context);
  }

  error(message: unknown, stackOrContext?: string, context?: string): void {
    if (context) {
      this.emit('error', message, context, { stack: stackOrContext });
      return;
    }

    const looksLikeStack =
      typeof stackOrContext === 'string' && stackOrContext.includes('\n');
    this.emit(
      'error',
      message,
      looksLikeStack ? undefined : stackOrContext,
      looksLikeStack ? { stack: stackOrContext } : undefined,
    );
  }

  warn(message: unknown, context?: string): void {
    this.emit('warn', message, context);
  }

  debug(message: unknown, context?: string): void {
    this.emit('debug', message, context);
  }

  verbose(message: unknown, context?: string): void {
    this.emit('verbose', message, context);
  }

  fatal(message: unknown, context?: string): void {
    this.emit('fatal', message, context);
  }

  logEvent(
    level: StructuredLogLevel,
    message: string,
    meta?: Record<string, unknown>,
    context?: string,
  ): void {
    this.emit(level, message, context, meta);
  }

  logHttp(entry: HttpAccessLogEntry): void {
    const level: StructuredLogLevel =
      entry.statusCode >= 500 ? 'error' : entry.statusCode >= 400 ? 'warn' : 'info';

    this.emit(level, `${entry.method} ${entry.path} ${entry.statusCode}`, 'HTTP', {
      method: entry.method,
      path: entry.path,
      route: entry.route,
      statusCode: entry.statusCode,
      durationMs: entry.durationMs,
      ip: entry.ip,
      userAgent: entry.userAgent,
    });
  }

  private shouldLog(level: StructuredLogLevel): boolean {
    if (!isMonitoringEnabled()) {
      return false;
    }
    return LEVEL_PRIORITY[level] <= LEVEL_PRIORITY[this.minLevel];
  }

  private emit(
    level: StructuredLogLevel,
    message: unknown,
    context?: string,
    meta?: Record<string, unknown>,
  ): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const ctx = getRequestContext();
    const maskedMessage = maskSensitiveData(message);
    const maskedMeta = meta ? maskSensitiveData(meta) : undefined;

    const payload: Record<string, unknown> = {
      timestamp: new Date().toISOString(),
      level,
      service: this.serviceName,
      env: this.envName,
      ...(ctx?.requestId ? { requestId: ctx.requestId } : {}),
      ...(ctx?.userId ? { userId: ctx.userId } : {}),
      ...(context ? { context } : {}),
      message:
        typeof maskedMessage === 'string'
          ? maskedMessage
          : maskedMessage instanceof Object
            ? JSON.stringify(maskedMessage)
            : String(maskedMessage),
      ...maskedMeta,
    };

    const line = `${JSON.stringify(payload)}\n`;

    if (level === 'error' || level === 'fatal') {
      process.stderr.write(line);
    } else {
      process.stdout.write(line);
    }

    if (this.writeToFile) {
      this.appendToLogFiles(level, line);
    }
  }

  private appendToLogFiles(level: StructuredLogLevel, line: string): void {
    const dateStamp = new Date().toISOString().slice(0, 10);

    if (!this.dirEnsured) {
      try {
        fs.mkdirSync(this.logsDir, { recursive: true });
        this.dirEnsured = true;
      } catch {
        return;
      }
    }

    const appLogFile = path.join(this.logsDir, `app-${dateStamp}.log`);
    void fs.promises.appendFile(appLogFile, line, 'utf8').catch(() => {});

    if (level === 'error' || level === 'fatal') {
      const errorLogFile = path.join(this.logsDir, `error-${dateStamp}.log`);
      void fs.promises.appendFile(errorLogFile, line, 'utf8').catch(() => {});
    }

    if (this.lastCleanupDate !== dateStamp) {
      this.lastCleanupDate = dateStamp;
      void this.cleanupOldLogs().catch(() => {});
    }
  }

  private async cleanupOldLogs(): Promise<void> {
    const files = await fs.promises.readdir(this.logsDir);
    const cutoffMs = Date.now() - this.retentionDays * 24 * 60 * 60 * 1000;

    await Promise.all(
      files
        .filter((file) => /^(app|error)-\d{4}-\d{2}-\d{2}\.log$/.test(file))
        .map(async (file) => {
          const fullPath = path.join(this.logsDir, file);
          const stat = await fs.promises.stat(fullPath);
          if (stat.mtimeMs < cutoffMs) {
            await fs.promises.unlink(fullPath);
          }
        }),
    );
  }
}
