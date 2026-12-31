import { type ExecutionContext, Injectable, Optional } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import {
  getCookieValue,
  SESSION_COOKIE_NAME,
} from '../utils/cookie.util.js';
import { AuthService } from '../../modules/auth/auth.service.js';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(@Optional() private readonly authService?: AuthService) {
    super();
  }

  override async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      return (await super.canActivate(context)) as boolean;
    }

    const sid = getCookieValue(req.headers.cookie, SESSION_COOKIE_NAME);
    if (sid && this.authService) {
      req.user = await this.authService.resolveSessionBySid(sid);
      return true;
    }

    return (await super.canActivate(context)) as boolean;
  }
}
