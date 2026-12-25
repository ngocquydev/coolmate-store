import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { getRequestId } from '../context/request-context.js';
import { JsonLoggerService } from '../logger/json-logger.service.js';
import { isMonitoringEnabled } from '../../common/config/monitoring.config.js';

@Catch()
@Injectable()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly devLogger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly logger: JsonLoggerService) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;
    const statusCode = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse = isHttpException ? exception.getResponse() : null;
    const requestId = getRequestId();
    const path = (request.originalUrl || request.url || '/').split('?')[0];

    if (isMonitoringEnabled()) {
      if (statusCode >= 500) {
        this.logger.logEvent(
          'error',
          isHttpException
            ? exception.message
            : 'Unhandled internal server error',
          {
            statusCode,
            method: request.method,
            path,
            stack: exception instanceof Error ? exception.stack : undefined,
          },
          'ExceptionFilter',
        );
      } else {
        this.logger.logEvent(
          'warn',
          isHttpException ? exception.message : 'Client request error',
          {
            statusCode,
            method: request.method,
            path,
          },
          'ExceptionFilter',
        );
      }
    } else if (statusCode >= 500) {
      this.devLogger.error(
        `${request.method} ${path} -> ${statusCode}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    if (
      exceptionResponse &&
      typeof exceptionResponse === 'object' &&
      !Array.isArray(exceptionResponse)
    ) {
      response.status(statusCode).json({
        ...(exceptionResponse as Record<string, unknown>),
        ...(requestId ? { requestId } : {}),
      });
      return;
    }

    response.status(statusCode).json({
      statusCode,
      message:
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : 'Internal server error',
      path,
      timestamp: new Date().toISOString(),
      ...(requestId ? { requestId } : {}),
    });
  }
}
