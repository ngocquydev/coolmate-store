import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { handleDatabaseError } from '../../common/config/db/typeorm.config.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './entities/product.entity.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    try {
      const product = this.productRepository.create(createProductDto);
      const result = await this.productRepository
        .createQueryBuilder()
        .insert()
        .into(Product)
        .values(product)
        .returning('*')
        .execute();

      return result.raw[0] as Product;
    } catch (error) {
      handleDatabaseError(error, 'Slug hoặc SKU sản phẩm đã tồn tại');
    }
  }

  async findAll(): Promise<Product[]> {
    const products = await this.productRepository
      .createQueryBuilder('product')
      .orderBy('product.createdAt', 'DESC')
      .getMany();

    if (products.length === 0) {
      throw new NotFoundException('Chưa có sản phẩm nào');
    }

    return products;
  }

  async findOne(id: number): Promise<Product> {
    const detailProduct = await this.productRepository
      .createQueryBuilder('product')
      .where('product.id = :id', { id })
      .getOne();

    if (!detailProduct) {
      throw new NotFoundException(`Không tìm thấy sản phẩm với id ${id}`);
    }

    return detailProduct;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    try {
      const result = await this.productRepository
        .createQueryBuilder()
        .update(Product)
        .set(updateProductDto)
        .where('id = :id', { id })
        .returning('*')
        .execute();

      if (!result.affected) {
        throw new NotFoundException(`Không tìm thấy sản phẩm với id ${id}`);
      }

      return result.raw[0] as Product;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      handleDatabaseError(error, 'Slug hoặc SKU sản phẩm đã tồn tại');
    }
  }

  async remove(id: number) {
    const result = await this.productRepository
      .createQueryBuilder()
      .softDelete()
      .from(Product)
      .where('id = :id', { id })
      .execute();

    if (!result.affected) {
      throw new NotFoundException(`Không tìm thấy sản phẩm với id ${id}`);
    }

    return {
      id: id,
      message: 'Xoá sản phẩm thành công',
    };
  }
}
