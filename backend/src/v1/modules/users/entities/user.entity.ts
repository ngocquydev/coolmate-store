import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type ValueTransformer,
} from 'typeorm';
import {
  AuthProvider,
  CoolClubTier,
  UserGender,
  UserRole,
} from '../enums/user.enum.js';

export { AuthProvider, CoolClubTier, UserGender, UserRole };

const decimalToNumberTransformer: ValueTransformer = {
  to: (value: number | null | undefined): number => value ?? 0,
  from: (value: string | number | null | undefined): number =>
    value === null || value === undefined ? 0 : Number(value),
};

@Entity({ name: 'users' })
@Index('idx_users_role_is_active', ['role', 'isActive'])
@Index('idx_users_coolclub_tier', ['coolclubTier'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
    nullable: true,
  })
  username: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    unique: true,
    nullable: true,
  })
  email: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  phone: string | null;

  @Column({
    name: 'password_hash',
    type: 'varchar',
    length: 255,
    nullable: true,
    select: false,
  })
  passwordHash: string | null;

  @Column({
    name: 'full_name',
    type: 'varchar',
    length: 150,
  })
  fullName: string;

  @Column({
    name: 'avatar_url',
    type: 'text',
    nullable: true,
  })
  avatarUrl: string | null;

  @Column({
    type: 'enum',
    enum: UserGender,
    enumName: 'user_gender_enum',
    nullable: true,
  })
  gender: UserGender | null;

  @Column({
    type: 'enum',
    enum: UserRole,
    enumName: 'user_role_enum',
    default: UserRole.CUSTOMER,
  })
  role: UserRole;

  @Column({
    name: 'auth_provider',
    type: 'enum',
    enum: AuthProvider,
    enumName: 'auth_provider_enum',
    default: AuthProvider.LOCAL,
  })
  authProvider: AuthProvider;

  @Column({
    name: 'coolclub_tier',
    type: 'enum',
    enum: CoolClubTier,
    enumName: 'coolclub_tier_enum',
    default: CoolClubTier.BRONZE,
  })
  coolclubTier: CoolClubTier;

  @Column({
    name: 'coolcash_balance',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: '0.00',
    transformer: decimalToNumberTransformer,
  })
  coolcashBalance: number;

  @Column({
    name: 'coolcash_pending',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: '0.00',
    transformer: decimalToNumberTransformer,
  })
  coolcashPending: number;

  @Column({
    name: 'total_spent',
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: '0.00',
    transformer: decimalToNumberTransformer,
  })
  totalSpent: number;

  @Column({
    type: 'date',
    nullable: true,
  })
  birthday: string | null;

  @Column({
    type: 'smallint',
    nullable: true,
  })
  height: number | null;

  @Column({
    type: 'smallint',
    nullable: true,
  })
  weight: number | null;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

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
}
