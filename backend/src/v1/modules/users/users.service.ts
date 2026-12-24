import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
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
      const authProvider = createUserDto.authProvider ?? AuthProvider.LOCAL;
      const username = createUserDto.username?.trim().toLowerCase() || null;
      const email = createUserDto.email?.trim().toLowerCase() || null;
      const phone = createUserDto.phone?.trim() || null;

      if (username) {
        const existingByUsername = await this.userRepository.findOne({
          where: { username },
        });
        if (existingByUsername) {
          throw new ConflictException('Tên đăng nhập đã được sử dụng');
        }
      }

      if (email) {
        const existingByEmail = await this.userRepository.findOne({
          where: { email },
        });
        if (existingByEmail) {
          throw new ConflictException('Email đã được sử dụng');
        }
      }

      const user = this.userRepository.create({
        username,
        email,
        phone,
        passwordHash: createUserDto.passwordHash ?? null,
        fullName: createUserDto.fullName.trim(),
        avatarUrl: createUserDto.avatarUrl ?? null,
        gender: createUserDto.gender ?? null,
        authProvider,
      });

      const savedUser = await this.userRepository.save(user);
      savedUser.passwordHash = null;
      return savedUser;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      const pgCode = (error as { code?: string })?.code;
      if (pgCode === '23505') {
        throw new ConflictException(
          'Tên đăng nhập, email hoặc số điện thoại đã tồn tại',
        );
      }
      throw new InternalServerErrorException(
        'Không thể tạo tài khoản người dùng',
      );
    }
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id: userId, isActive: true },
    });
    if (!user) {
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa',
      );
    }
    return user;
  }

  update(id: number, _updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
