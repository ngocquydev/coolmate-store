import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'taikhoan123' })
  @IsString()
  @IsNotEmpty({ message: 'Tên đăng nhập không được để trống' })
  @Matches(/^[a-zA-Z0-9_.-]{3,50}$/, {
    message: 'Tên đăng nhập chỉ gồm chữ, số, _, ., - (3-50 ký tự)',
  })
  username: string;

  @ApiProperty({ example: 'MatKhau123!', minLength: 8 })
  @IsString()
  @IsNotEmpty({ message: 'Mật khẩu không được để trống' })
  @MinLength(8, { message: 'Mật khẩu phải có ít nhất 8 ký tự' })
  @MaxLength(100)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/, {
    message: 'Mật khẩu phải gồm chữ hoa, chữ thường, số và ký tự đặc biệt',
  })
  password: string;
}
