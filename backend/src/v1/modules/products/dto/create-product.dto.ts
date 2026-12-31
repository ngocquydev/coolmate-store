import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { trimString } from '../../../common/utils/transform.util.js';
import { ProductStatus } from '../entities/product.entity.js';

export class CreateProductDto {
  @ApiProperty({ example: 'Áo thun nam Cotton Compact', maxLength: 200 })
  @Transform(trimString)
  @IsString({ message: 'Tên sản phẩm phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Tên sản phẩm không được để trống' })
  @MaxLength(200, { message: 'Tên sản phẩm tối đa 200 ký tự' })
  name: string;

  @ApiProperty({ example: 'ao-thun-nam-cotton-compact', maxLength: 220 })
  @Transform(trimString)
  @IsString({ message: 'Slug phải là chuỗi ký tự' })
  @IsNotEmpty({ message: 'Slug không được để trống' })
  @MaxLength(220, { message: 'Slug tối đa 220 ký tự' })
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug chỉ gồm chữ thường, số và dấu gạch ngang (-)',
  })
  slug: string;

  @ApiPropertyOptional({ example: 'CM-TSHIRT-001', maxLength: 64 })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'SKU phải là chuỗi ký tự' })
  @MaxLength(64, { message: 'SKU tối đa 64 ký tự' })
  sku?: string;

  @ApiPropertyOptional({ example: 'Áo thun cotton thoáng mát', maxLength: 500 })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'Mô tả ngắn phải là chuỗi ký tự' })
  @MaxLength(500, { message: 'Mô tả ngắn tối đa 500 ký tự' })
  shortDescription?: string;

  @ApiPropertyOptional({ example: 'Chất liệu 100% Cotton Compact...' })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'Mô tả chi tiết phải là chuỗi ký tự' })
  description?: string;

  @ApiProperty({ example: 249000, minimum: 0 })
  @Type(() => Number)
  @IsNumber({}, { message: 'Giá sản phẩm phải là số' })
  @Min(0, { message: 'Giá sản phẩm không được âm' })
  price: number;

  @ApiPropertyOptional({ example: 299000, minimum: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber({}, { message: 'Giá gốc phải là số' })
  @Min(0, { message: 'Giá gốc không được âm' })
  compareAtPrice?: number;

  @ApiPropertyOptional({ example: 100, default: 0, minimum: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt({ message: 'Số lượng tồn kho phải là số nguyên' })
  @Min(0, { message: 'Số lượng tồn kho không được âm' })
  stock?: number;

  @ApiPropertyOptional({ example: 'ao-thun', maxLength: 100 })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'Danh mục phải là chuỗi ký tự' })
  @MaxLength(100, { message: 'Danh mục tối đa 100 ký tự' })
  category?: string;

  @ApiPropertyOptional({ example: 'Coolmate', maxLength: 100 })
  @Transform(trimString)
  @IsOptional()
  @IsString({ message: 'Thương hiệu phải là chuỗi ký tự' })
  @MaxLength(100, { message: 'Thương hiệu tối đa 100 ký tự' })
  brand?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/images/tshirt.jpg',
    maxLength: 500,
  })
  @Transform(trimString)
  @IsOptional()
  @IsUrl({}, { message: 'Thumbnail URL không hợp lệ' })
  @MaxLength(500, { message: 'Thumbnail URL tối đa 500 ký tự' })
  thumbnailUrl?: string;

  @ApiPropertyOptional({
    example: ['https://example.com/images/1.jpg'],
    type: [String],
  })
  @IsOptional()
  @IsArray({ message: 'Danh sách ảnh phải là mảng' })
  @IsString({ each: true, message: 'Mỗi ảnh phải là chuỗi URL' })
  images?: string[];

  @ApiPropertyOptional({ example: ['S', 'M', 'L', 'XL'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'Danh sách size phải là mảng' })
  @IsString({ each: true, message: 'Mỗi size phải là chuỗi ký tự' })
  sizes?: string[];

  @ApiPropertyOptional({ example: ['Đen', 'Trắng', 'Xanh'], type: [String] })
  @IsOptional()
  @IsArray({ message: 'Danh sách màu phải là mảng' })
  @IsString({ each: true, message: 'Mỗi màu phải là chuỗi ký tự' })
  colors?: string[];

  @ApiPropertyOptional({
    enum: ProductStatus,
    default: ProductStatus.ACTIVE,
  })
  @IsOptional()
  @IsEnum(ProductStatus, { message: 'Trạng thái sản phẩm không hợp lệ' })
  status?: ProductStatus;

  @ApiPropertyOptional({ example: false, default: false })
  @IsOptional()
  @IsBoolean({ message: 'isFeatured phải là boolean' })
  isFeatured?: boolean;
}
