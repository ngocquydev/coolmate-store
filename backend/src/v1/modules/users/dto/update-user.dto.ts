import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
  registerDecorator,
  type ValidationOptions,
} from 'class-validator';
import {
  normalizeEmail,
  trimString,
} from '../../../common/utils/transform.util.js';
import { UserGender } from '../enums/user.enum.js';

function IsPastYearBirthday(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'isPastYearBirthday',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          if (typeof value !== 'string') return false;
          let day: number;
          let month: number;
          let year: number;
          if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            [year, month, day] = value.split('-').map(Number);
          } else if (
            /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(value)
          ) {
            [day, month, year] = value.split('/').map(Number);
          } else {
            return false;
          }
          const date = new Date(Date.UTC(year, month - 1, day));
          const isRealDate =
            date.getUTCFullYear() === year &&
            date.getUTCMonth() + 1 === month &&
            date.getUTCDate() === day;
          if (!isRealDate) return false;
          const currentYear = new Date().getFullYear();
          return (
            date.getTime() < Date.now() && year >= 1900 && year < currentYear
          );
        },
      },
    });
  };
}

export class UpdateUserDto {
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'user@coolmate.me',
    maxLength: 255,
  })
  @Transform(normalizeEmail)
  @IsOptional()
  @IsEmail({}, { message: 'Email không hợp lệ' })
  @MaxLength(255, { message: 'Email tối đa 255 ký tự' })
  email?: string | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: '0901234567',
    maxLength: 20,
  })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'Số điện thoại phải là chuỗi ký tự' })
  @MaxLength(20, { message: 'Số điện thoại tối đa 20 ký tự' })
  @Matches(/^(0|\+84)[35789]\d{8}$/, {
    message: 'Số điện thoại Việt Nam không hợp lệ',
  })
  phone?: string | null;

  @ApiPropertyOptional({
    example: 'Nguyễn Văn A',
    minLength: 2,
    maxLength: 150,
  })
  @Transform(trimString)
  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: 'Họ và tên phải là chuỗi ký tự' })
  @MinLength(2, { message: 'Họ và tên phải có ít nhất 2 ký tự' })
  @MaxLength(150, { message: 'Họ và tên tối đa 150 ký tự' })
  fullName?: string;

  @ApiPropertyOptional({
    enum: UserGender,
    nullable: true,
    example: UserGender.MALE,
  })
  @IsOptional()
  @IsEnum(UserGender, { message: 'Giới tính không hợp lệ' })
  gender?: UserGender | null;

  @ApiPropertyOptional({
    type: String,
    format: 'date',
    nullable: true,
    example: '2000-01-15',
  })
  @Transform(trimString)
  @IsOptional()
  @IsPastYearBirthday({
    message:
      'Ngày sinh phải là ngày hợp lệ trong quá khứ (từ năm 1900 và nhỏ hơn năm hiện tại)',
  })
  birthday?: string | null;

  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    example: 170,
    minimum: 100,
    maximum: 250,
  })
  @IsOptional()
  @IsInt({ message: 'Chiều cao phải là số nguyên (cm)' })
  @Min(100, { message: 'Chiều cao phải từ 100 đến 250 cm' })
  @Max(250, { message: 'Chiều cao phải từ 100 đến 250 cm' })
  height?: number | null;

  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    example: 65,
    minimum: 30,
    maximum: 200,
  })
  @IsOptional()
  @IsInt({ message: 'Cân nặng phải là số nguyên (kg)' })
  @Min(30, { message: 'Cân nặng phải từ 30 đến 200 kg' })
  @Max(200, { message: 'Cân nặng phải từ 30 đến 200 kg' })
  weight?: number | null;
}
