import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import {
  clearSessionCookie,
  getCookieValue,
  SESSION_COOKIE_NAME,
  setSessionCookie,
} from '../../common/utils/cookie.util.js';
import { AuthProvider } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { AuthService, type AuthTokens } from './auth.service.js';
import { ChangePasswordDto } from './dto/changePassword.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { FacebookAuthGuard } from '../../common/guards/facebook.guard.js';
import { GoogleAuthGuard } from '../../common/guards/google.guard.js';
import { JwtAuthGuard } from '../../common/guards/jwt.guard.js';
import { LocalGuard } from '../../common/guards/local.guard.js';
import type { FacebookOAuthUser } from './strategies/facebook.strategy.js';
import type { GoogleOAuthUser } from './strategies/google.strategy.js';
import { UpdateUserDto } from '../users/dto/update-user.dto.js';
import { EmailService } from '../message/email.service.js';
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UsersService,
    private readonly emailService: EmailService,
  ) {}

  @Post('register')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @ApiOperation({
    summary: 'Đăng ký tài khoản mới (lưu token trên Redis, gắn sid cookie)',
  })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'Đăng ký thành công' })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  @ApiResponse({
    status: 409,
    description: 'Tên đăng nhập hoặc email đã tồn tại',
  })
  async register(
    @Body() registerDto: RegisterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const session = await this.authService.register(registerDto);
    setSessionCookie(res, session.sid, this.authService.getRefreshTtlSeconds());
    return {
      message: 'Đăng ký thành công',
      user: session.user,
    };
  }

  @Post('login')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  @UseGuards(LocalGuard)
  @ApiOperation({
    summary: 'Đăng nhập (lưu access/refresh token trên Redis, gắn sid cookie)',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Đăng nhập thành công, trả về thông tin user',
  })
  @ApiResponse({ status: 401, description: 'Sai tài khoản hoặc mật khẩu' })
  login(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const session = req.user as AuthTokens;
    setSessionCookie(res, session.sid, this.authService.getRefreshTtlSeconds());
    return {
      message: 'Đăng nhập thành công',
      user: session.user,
    };
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Làm mới phiên token trên Redis' })
  @ApiBody({ type: RefreshTokenDto })
  @ApiResponse({
    status: 201,
    description: 'Cấp lại cặp token mới trên Redis',
  })
  @ApiResponse({
    status: 401,
    description: 'Refresh token không hợp lệ hoặc đã hết hạn',
  })
  async refresh(
    @Body() refreshTokenDto: RefreshTokenDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const session = await this.authService.refreshTokens(
      refreshTokenDto.refreshToken,
    );
    setSessionCookie(res, session.sid, this.authService.getRefreshTtlSeconds());
    return {
      message: 'Làm mới phiên thành công',
      user: session.user,
    };
  }

  @Get('google')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({ summary: 'Chuyển hướng sang trang đăng nhập Google OAuth2' })
  googleAuth() {
    // Passport tự động redirect sang Google
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  @ApiOperation({
    summary: 'Callback từ Google OAuth2 (lưu Redis session & redirect về FE)',
  })
  async googleAuthCallback(@Req() req: Request, @Res() res: Response) {
    const googleUser = req.user as GoogleOAuthUser;
    const session = await this.authService.oauthLogin({
      ...googleUser,
      authProvider: AuthProvider.GOOGLE,
    });
    setSessionCookie(res, session.sid, this.authService.getRefreshTtlSeconds());

    const frontendUrl =
      process.env.FRONTEND_URL?.trim() || 'http://localhost:3001';
    res.redirect(`${frontendUrl}/profile`);
  }

  @Get('facebook')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @UseGuards(FacebookAuthGuard)
  @ApiOperation({
    summary: 'Chuyển hướng sang trang đăng nhập Facebook OAuth2',
  })
  facebookAuth() {
    // Passport tự động redirect sang Facebook
  }

  @Get('facebook/callback')
  @UseGuards(FacebookAuthGuard)
  @ApiOperation({
    summary: 'Callback từ Facebook OAuth2 (lưu Redis session & redirect về FE)',
  })
  async facebookAuthCallback(@Req() req: Request, @Res() res: Response) {
    const facebookUser = req.user as FacebookOAuthUser;
    const session = await this.authService.oauthLogin({
      ...facebookUser,
      authProvider: AuthProvider.FACEBOOK,
    });
    setSessionCookie(res, session.sid, this.authService.getRefreshTtlSeconds());

    const frontendUrl =
      process.env.FRONTEND_URL?.trim() || 'http://localhost:3001';
    res.redirect(`${frontendUrl}/profile`);
  }

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary:
      'Lấy thông tin user hiện tại từ Redis session (sid cookie) hoặc JWT',
  })
  @ApiResponse({ status: 200, description: 'Thông tin user đầy đủ' })
  @ApiResponse({
    status: 401,
    description: 'Chưa đăng nhập hoặc phiên hết hạn',
  })
  getMe(@Req() req: Request) {
    const user = req.user as { userId?: string; sub?: string };
    return this.userService.getProfile(user.userId ?? user.sub ?? '');
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Đăng xuất, xóa phiên & token khỏi Redis' })
  @ApiResponse({ status: 200, description: 'Đăng xuất thành công' })
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body?: Partial<RefreshTokenDto>,
  ) {
    const sid = getCookieValue(req.headers.cookie, SESSION_COOKIE_NAME);
    const result = await this.authService.logoutBySession(
      sid,
      body?.refreshToken,
    );
    clearSessionCookie(res);
    return result;
  }
  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Cập nhật thông tin hồ sơ user hiện tại',
  })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({
    status: 200,
    description: 'Cập nhật thông tin thành công',
  })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  @ApiResponse({
    status: 401,
    description: 'Chưa đăng nhập hoặc phiên hết hạn',
  })
  @ApiResponse({ status: 409, description: 'Email đã được sử dụng' })
  async updateProfile(@Req() req: Request, @Body() payload: UpdateUserDto) {
    const authUser = req.user as { userId?: string; sub?: string };
    const userId = authUser.userId ?? authUser.sub ?? '';
    const user = await this.userService.update(userId, payload);
    return {
      message: 'Cập nhật thông tin thành công',
      user,
    };
  }
  @Post('send-change-password-otp')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Gửi mã OTP 6 số (hết hạn sau 60s) qua email để đổi mật khẩu',
  })
  @ApiResponse({ status: 200, description: 'Đã gửi mã OTP qua email' })
  @ApiResponse({
    status: 400,
    description: 'Tài khoản chưa có email hoặc gửi email thất bại',
  })
  @ApiResponse({
    status: 401,
    description: 'Chưa đăng nhập hoặc phiên hết hạn',
  })
  async sendChangePasswordOtp(
    @Req() req: Request,
    @Body() body?: { email?: string },
  ) {
    const authUser = req.user as { userId?: string; sub?: string };
    const userId = authUser.userId ?? authUser.sub ?? '';
    const { email, fullName, otp, ttlSeconds } =
      await this.authService.issueChangePasswordOtp(userId, body?.email);

    await this.emailService.sendChangePasswordOtp(
      email,
      otp,
      fullName,
      ttlSeconds,
    );

    return {
      message: 'Đã gửi mã OTP qua email',
      expiresInSeconds: ttlSeconds,
    };
  }

  @Put('change-password')
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Đổi mật khẩu bằng mã OTP 6 số gửi qua email',
  })
  @ApiBody({ type: ChangePasswordDto })
  @ApiResponse({ status: 200, description: 'Đổi mật khẩu thành công' })
  @ApiResponse({
    status: 400,
    description: 'Mã OTP sai/hết hạn hoặc mật khẩu không hợp lệ',
  })
  @ApiResponse({
    status: 401,
    description: 'Chưa đăng nhập hoặc phiên hết hạn',
  })
  async changePasswordToEmail(
    @Req() req: Request,
    @Body() dto: ChangePasswordDto,
  ) {
    const authUser = req.user as { userId?: string; sub?: string };
    const userId = authUser.userId ?? authUser.sub ?? '';
    return this.authService.changePassword(userId, dto);
  }
}
