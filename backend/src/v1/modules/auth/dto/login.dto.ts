import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'taikhoan123' })
  @IsString()
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: 'MatKhau123!', minLength: 8 })
  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password: string;
}
