import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { normalizeEmail } from '../../../common/utils/transform.util.js';

export class RegisterDto {
  @ApiProperty({ example: 'taikhoan123' })
  @Transform(normalizeEmail)
  @IsString()
  @Matches(/^[a-zA-Z0-9_.-]{3,50}$/, {
    message: 'Tên đăng nhập chỉ gồm chữ, số, _, ., - (3-50 ký tự)',
  })
  username: string;

  @ApiProperty({ example: 'MatKhau123!', minLength: 8 })
  @IsString()
  @MinLength(8, { message: 'Mật khẩu phải có ít nhất 8 ký tự' })
  @MaxLength(100)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/, {
    message: 'Mật khẩu phải gồm chữ hoa, chữ thường, số và ký tự đặc biệt',
  })
  password: string;

  @ApiProperty({ example: 'Nguyễn Văn A' })
  @IsString()
  @MaxLength(150)
  fullName: string;

  @ApiPropertyOptional({ example: '0901234567' })
  @IsOptional()
  @IsString()
  @Matches(/^(0|\+84)[35789]\d{8}$/, {
    message: 'Số điện thoại Việt Nam không hợp lệ',
  })
  phone?: string;
}
