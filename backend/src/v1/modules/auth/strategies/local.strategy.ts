import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService, type AuthTokens } from '../auth.service.js';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super();
  }

  async validate(username: string, password: string): Promise<AuthTokens> {
    const tokens = await this.authService.generateJwt({ username, password });
    if (!tokens) {
      throw new UnauthorizedException('Tài khoản hoặc mật khẩu không chính xác');
    }
    return tokens;
  }
}
