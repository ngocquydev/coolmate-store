import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { handleDatabaseError } from '../../common/config/db/typeorm.config.js';
import {
  normalizeNullableIdentifier,
  normalizeNullableText,
  omitUndefined,
} from '../../common/utils/transform.util.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { AuthProvider, User } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(
    createUserDto: CreateUserDto & {
      username?: string;
      passwordHash?: string;
    },
  ): Promise<User> {
    try {
      const username = normalizeNullableIdentifier(createUserDto.username);
      const email = normalizeNullableIdentifier(createUserDto.email);

      if (username || email) {
        const existing = await this.userRepository
          .createQueryBuilder('user')
          .select(['user.id', 'user.username', 'user.email'])
          .where('user.username = :username', { username })
          .orWhere('user.email = :email', { email })
          .getOne();

        if (existing) {
          throw new ConflictException(
            username && existing.username === username
              ? 'Tên đăng nhập đã được sử dụng'
              : 'Email đã được sử dụng',
          );
        }
      }

      const insertResult = await this.userRepository
        .createQueryBuilder()
        .insert()
        .into(User)
        .values({
          username,
          email,
          phone: normalizeNullableText(createUserDto.phone),
          passwordHash: createUserDto.passwordHash ?? null,
          fullName: createUserDto.fullName.trim(),
          gender: createUserDto.gender ?? null,
          authProvider: createUserDto.authProvider ?? AuthProvider.LOCAL,
        })
        .execute();

      const createdId = insertResult.identifiers[0]?.id as string | undefined;
      const createdUser = createdId
        ? await this.findActiveUserById(createdId)
        : null;

      if (!createdUser) {
        throw new InternalServerErrorException(
          'Không thể tạo tài khoản người dùng',
        );
      }
      return createdUser;
    } catch (error) {
      handleDatabaseError(
        error,
        'Không thể tạo tài khoản người dùng',
        'Tên đăng nhập, email hoặc số điện thoại đã tồn tại',
      );
    }
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.findActiveUserById(userId);
    if (!user) {
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }
    return user;
  }

  async update(userId: string, payload: UpdateUserDto): Promise<User> {
    try {
      const updateData = omitUndefined(payload);
      if (Object.keys(updateData).length === 0) {
        return await this.getProfile(userId);
      }

      const currentUser = await this.getProfile(userId);
      const changedData = Object.fromEntries(
        Object.entries(updateData).filter(([key, value]) => {
          const currentValue = currentUser[key as keyof User];
          return (value ?? null) !== (currentValue ?? null);
        }),
      ) as Partial<UpdateUserDto>;

      if (Object.keys(changedData).length === 0) {
        return currentUser;
      }

      if (changedData.email) {
        const existingByEmail = await this.userRepository
          .createQueryBuilder('user')
          .select('user.id')
          .where('user.email = :email', { email: changedData.email })
          .andWhere('user.id != :id', { id: userId })
          .getOne();

        if (existingByEmail) {
          throw new ConflictException('Email đã được sử dụng');
        }
      }

      const result = await this.userRepository
        .createQueryBuilder()
        .update(User)
        .set(changedData)
        .where('id = :id', { id: userId })
        .andWhere('isActive = :isActive', { isActive: true })
        .execute();

      if (!result.affected) {
        throw new UnauthorizedException(
          'Tài khoản không tồn tại hoặc đã bị khóa',
        );
      }

      return await this.getProfile(userId);
    } catch (error) {
      handleDatabaseError(
        error,
        'Không thể cập nhật thông tin người dùng',
        'Email hoặc số điện thoại đã tồn tại',
      );
    }
  }

  private findActiveUserById(userId: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .where('user.id = :id', { id: userId })
      .andWhere('user.isActive = :isActive', { isActive: true })
      .getOne();
  }
}
