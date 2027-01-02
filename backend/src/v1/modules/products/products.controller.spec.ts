import { Test, TestingModule } from '@nestjs/testing';
import { describe, beforeEach, expect, it, vi } from 'vitest';
import { JwtAuthGuard } from '../../common/guards/jwt.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { ROLES_KEY } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/enums/user.enum.js';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductStatus, type Product } from './entities/product.entity.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  let controller: ProductsController;
  let productsService: {
    create: ReturnType<typeof vi.fn>;
    findAll: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  };

  const mockProduct: Product = {
    id: 1,
    name: 'Áo thun nam Cotton Compact',
    slug: 'ao-thun-nam-cotton-compact',
    sku: 'CM-TSHIRT-001',
    shortDescription: 'Áo thun cotton thoáng mát',
    description: 'Chất liệu 100% Cotton Compact',
    price: 249000,
    compareAtPrice: 299000,
    stock: 100,
    category: 'ao-thun',
    brand: 'Coolmate',
    thumbnailUrl: 'https://example.com/images/tshirt.jpg',
    images: ['https://example.com/images/1.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Đen', 'Trắng'],
    status: ProductStatus.ACTIVE,
    isFeatured: false,
    createdAt: new Date('2027-01-01T00:00:00.000Z'),
    updatedAt: new Date('2027-01-01T00:00:00.000Z'),
    deletedAt: null,
  };

  beforeEach(async () => {
    productsService = {
      create: vi.fn(),
      findAll: vi.fn(),
      findOne: vi.fn(),
      update: vi.fn(),
      remove: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: productsService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('requires ADMIN or STAFF role on create', () => {
    const roles = Reflect.getMetadata(
      ROLES_KEY,
      ProductsController.prototype.create,
    ) as UserRole[];
    expect(roles).toEqual([UserRole.ADMIN, UserRole.STAFF]);
  });

  it('creates a product via ProductsService.create', async () => {
    const dto: CreateProductDto = {
      name: mockProduct.name,
      slug: mockProduct.slug,
      sku: mockProduct.sku ?? undefined,
      price: mockProduct.price,
      stock: mockProduct.stock,
    };
    productsService.create.mockResolvedValue(mockProduct);

    const result = await controller.create(dto);

    expect(productsService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(mockProduct);
  });

  it('calls findAll', async () => {
    productsService.findAll.mockResolvedValue([mockProduct]);

    const result = await controller.findAll();

    expect(result).toEqual([mockProduct]);
    expect(productsService.findAll).toHaveBeenCalledOnce();
  });

  it('calls findOne with numeric id', async () => {
    productsService.findOne.mockResolvedValue(mockProduct);

    const result = await controller.findOne('1');

    expect(result).toEqual(mockProduct);
    expect(productsService.findOne).toHaveBeenCalledWith(1);
  });

  it('calls update with numeric id and dto', async () => {
    const dto: UpdateProductDto = { name: 'Áo thun mới' };
    const updated = { ...mockProduct, name: 'Áo thun mới' };
    productsService.update.mockResolvedValue(updated);

    const result = await controller.update(1, dto);

    expect(result).toEqual(updated);
    expect(productsService.update).toHaveBeenCalledWith(1, dto);
  });

  it('calls remove with numeric id', async () => {
    productsService.remove.mockResolvedValue({
      message: 'Xoá sản phẩm thành công',
    });

    const result = await controller.remove(1);

    expect(result).toEqual({ message: 'Xoá sản phẩm thành công' });
    expect(productsService.remove).toHaveBeenCalledWith(1);
  });
});
