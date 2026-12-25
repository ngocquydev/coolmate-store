import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtAuthGuard } from './guards/jwt.guard.js';
import { LocalGuard } from './guards/local.guard.js';
import { AuthProvider } from '../users/entities/user.entity.js';
import { GoogleAuthGuard } from './guards/google.guard.js';
import type { GoogleOAuthUser } from './strategies/google.strategy.js';
import { UsersService } from '../users/users.service.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UsersService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Đăng ký tài khoản mới' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'Đăng ký thành công' })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  @ApiResponse({
    status: 409,
    description: 'Tên đăng nhập hoặc email đã tồn tại',
  })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @UseGuards(LocalGuard)
  @ApiOperation({ summary: 'Đăng nhập bằng tài khoản và mật khẩu' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 201,
    description: 'Đăng nhập thành công, trả về accessToken và refreshToken',
  })
  @ApiResponse({ status: 401, description: 'Sai tài khoản hoặc mật khẩu' })
  login(@Req() req: Request) {
    return req.user;
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Làm mới accessToken bằng refreshToken' })
  @ApiBody({ type: RefreshTokenDto })
  @ApiResponse({
    status: 201,
    description: 'Cấp lại cặp accessToken và refreshToken mới',
  })
  @ApiResponse({
    status: 401,
    description: 'Refresh token không hợp lệ hoặc đã hết hạn',
  })
  refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto.refreshToken);
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({
    summary: 'Callback từ Google OAuth2, trả về accessToken và refreshToken',
  })
  googleAuthCallback(@Req() req: Request) {
    const googleUser = req.user as GoogleOAuthUser;
    return this.authService.oauthLogin({
      ...googleUser,
      authProvider: AuthProvider.GOOGLE,
    });
  }

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Lấy thông tin user hiện tại từ JWT' })
  @ApiResponse({ status: 200, description: 'Thông tin user đầy đủ' })
  @ApiResponse({ status: 401, description: 'Thiếu hoặc sai accessToken' })
  getMe(@Req() req: Request) {
    const user = req.user as { userId?: string; sub?: string };
    return this.userService.getProfile(user.userId ?? user.sub ?? '');
  }
  @Post('logout')
  @ApiOperation({ summary: 'Đăng xuất và thu hồi token trên Redis' })
  @ApiBody({ type: RefreshTokenDto })
  @ApiResponse({ status: 201, description: 'Đăng xuất thành công' })
  logout(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.logout(refreshTokenDto.refreshToken);
  }
}
