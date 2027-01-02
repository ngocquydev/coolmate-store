import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type ValueTransformer,
} from 'typeorm';

export enum ProductStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  OUT_OF_STOCK = 'out_of_stock',
}

const decimalToNumberTransformer: ValueTransformer = {
  to: (value: number | null | undefined): number => value ?? 0,
  from: (value: string | number | null | undefined): number =>
    value === null || value === undefined ? 0 : Number(value),
};

@Entity({ name: 'products' })
@Index('idx_products_status_is_featured', ['status', 'isFeatured'])
@Index('idx_products_category', ['category'])
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 200,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 220,
    unique: true,
  })
  slug: string;

  @Column({
    type: 'varchar',
    length: 64,
    unique: true,
    nullable: true,
  })
  sku: string | null;

  @Column({
    name: 'short_description',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  shortDescription: string | null;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string | null;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: '0.00',
    transformer: decimalToNumberTransformer,
  })
  price: number;

  @Column({
    name: 'compare_at_price',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: true,
    transformer: decimalToNumberTransformer,
  })
  compareAtPrice: number | null;

  @Column({
    type: 'int',
    default: 0,
  })
  stock: number;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  category: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  brand: string | null;

  @Column({
    name: 'thumbnail_url',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  thumbnailUrl: string | null;

  @Column({
    type: 'jsonb',
    default: () => "'[]'",
  })
  images: string[];

  @Column({
    type: 'jsonb',
    default: () => "'[]'",
  })
  sizes: string[];

  @Column({
    type: 'jsonb',
    default: () => "'[]'",
  })
  colors: string[];

  @Column({
    type: 'enum',
    enum: ProductStatus,
    enumName: 'product_status_enum',
    default: ProductStatus.ACTIVE,
  })
  status: ProductStatus;

  @Column({
    name: 'is_featured',
    type: 'boolean',
    default: false,
  })
  isFeatured: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamptz',
    nullable: true,
  })
  deletedAt: Date | null;
}
