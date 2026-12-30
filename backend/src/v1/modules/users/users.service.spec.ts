import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { AuthProvider, User, UserGender } from './entities/user.entity.js';
import { CoolClubTier, UserRole } from './enums/user.enum.js';
import { UsersService } from './users.service.js';

function createSelectQb(result: Partial<User> | null) {
  return {
    select: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    andWhere: vi.fn().mockReturnThis(),
    orWhere: vi.fn().mockReturnThis(),
    getOne: vi.fn().mockResolvedValue(result),
  };
}

function createInsertQb(id: string) {
  return {
    insert: vi.fn().mockReturnThis(),
    into: vi.fn().mockReturnThis(),
    values: vi.fn().mockReturnThis(),
    execute: vi.fn().mockResolvedValue({ identifiers: [{ id }] }),
  };
}

function createUpdateQb(affected: number) {
  return {
    update: vi.fn().mockReturnThis(),
    set: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    andWhere: vi.fn().mockReturnThis(),
    execute: vi.fn().mockResolvedValue({ affected }),
  };
}

describe('UsersService', () => {
  let service: UsersService;
  let mockUserRepo: { createQueryBuilder: ReturnType<typeof vi.fn> };

  const sampleUser: User = Object.assign(new User(), {
    id: 'user-uuid-1',
    username: 'taikhoan123',
    email: 'user@coolmate.me',
    phone: '0901234567',
    passwordHash: null,
    fullName: 'Nguyễn Văn A',
    avatarUrl: null,
    gender: UserGender.MALE,
    role: UserRole.CUSTOMER,
    authProvider: AuthProvider.LOCAL,
    coolclubTier: CoolClubTier.BRONZE,
    coolcashBalance: 50000,
    coolcashPending: 0,
    totalSpent: 0,
    birthday: '2000-01-15',
    height: 170,
    weight: 65,
    isActive: true,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  });

  beforeEach(async () => {
    mockUserRepo = { createQueryBuilder: vi.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: mockUserRepo },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('checks duplicates, inserts normalized values, and returns the created user', async () => {
      const duplicateQb = createSelectQb(null);
      const insertQb = createInsertQb('user-uuid-1');
      const fetchQb = createSelectQb(sampleUser);
      mockUserRepo.createQueryBuilder
        .mockReturnValueOnce(duplicateQb)
        .mockReturnValueOnce(insertQb)
        .mockReturnValueOnce(fetchQb);

      const created = await service.create({
        username: ' TaiKhoan123 ',
        email: ' USER@coolmate.me ',
        phone: ' 0901234567 ',
        fullName: '  Nguyễn Văn A  ',
        passwordHash: 'salt:hash',
      });

      expect(duplicateQb.where).toHaveBeenCalledWith(
        'user.username = :username',
        { username: 'taikhoan123' },
      );
      expect(duplicateQb.orWhere).toHaveBeenCalledWith('user.email = :email', {
        email: 'user@coolmate.me',
      });
      expect(insertQb.into).toHaveBeenCalledWith(User);
      expect(insertQb.values).toHaveBeenCalledWith({
        username: 'taikhoan123',
        email: 'user@coolmate.me',
        phone: '0901234567',
        passwordHash: 'salt:hash',
        fullName: 'Nguyễn Văn A',
        gender: null,
        authProvider: AuthProvider.LOCAL,
      });
      expect(fetchQb.where).toHaveBeenCalledWith('user.id = :id', {
        id: 'user-uuid-1',
      });
      expect(created).toEqual(sampleUser);
    });

    it('throws ConflictException when username is already taken', async () => {
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(
        createSelectQb({ id: 'other', username: 'taikhoan123', email: null }),
      );

      await expect(
        service.create({ username: 'taikhoan123', fullName: 'Nguyễn Văn A' }),
      ).rejects.toThrow('Tên đăng nhập đã được sử dụng');
    });

    it('throws ConflictException when email is already taken', async () => {
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(
        createSelectQb({ id: 'other', username: null, email: 'a@b.com' }),
      );

      await expect(
        service.create({ email: 'a@b.com', fullName: 'Nguyễn Văn A' }),
      ).rejects.toThrow('Email đã được sử dụng');
    });
  });

  describe('getProfile', () => {
    it('throws UnauthorizedException when active user is not found', async () => {
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(createSelectQb(null));

      await expect(service.getProfile('missing-user')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('update', () => {
    it('updates profile fields via TypeORM QueryBuilder and returns updated user', async () => {
      const emailCheckQb = createSelectQb(null);
      const updateQb = createUpdateQb(1);
      const updatedUser = Object.assign(new User(), sampleUser, {
        fullName: 'Quý Nguyễn',
        email: 'new@coolmate.me',
        height: 172,
      });
      mockUserRepo.createQueryBuilder
        .mockReturnValueOnce(createSelectQb(sampleUser))
        .mockReturnValueOnce(emailCheckQb)
        .mockReturnValueOnce(updateQb)
        .mockReturnValueOnce(createSelectQb(updatedUser));

      const dto = plainToInstance(UpdateUserDto, {
        fullName: '  Quý Nguyễn  ',
        email: ' NEW@coolmate.me ',
        height: 172,
        phone: undefined,
      });

      const updated = await service.update('user-uuid-1', dto);

      expect(updateQb.update).toHaveBeenCalledWith(User);
      expect(updateQb.set).toHaveBeenCalledWith({
        fullName: 'Quý Nguyễn',
        email: 'new@coolmate.me',
        height: 172,
      });
      expect(updateQb.where).toHaveBeenCalledWith('id = :id', {
        id: 'user-uuid-1',
      });
      expect(updateQb.andWhere).toHaveBeenCalledWith('isActive = :isActive', {
        isActive: true,
      });
      expect(updated.email).toBe('new@coolmate.me');
    });

    it('returns current profile without running update query when payload is empty', async () => {
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(
        createSelectQb(sampleUser),
      );

      const result = await service.update('user-uuid-1', {});

      expect(mockUserRepo.createQueryBuilder).toHaveBeenCalledTimes(1);
      expect(result).toEqual(sampleUser);
    });

    it('returns current profile without running update query when payload values match existing data', async () => {
      mockUserRepo.createQueryBuilder.mockReturnValueOnce(
        createSelectQb(sampleUser),
      );

      const result = await service.update('user-uuid-1', {
        fullName: sampleUser.fullName,
        email: sampleUser.email,
        height: sampleUser.height,
      });

      expect(mockUserRepo.createQueryBuilder).toHaveBeenCalledTimes(1);
      expect(result).toEqual(sampleUser);
    });

    it('throws ConflictException if email belongs to another account', async () => {
      mockUserRepo.createQueryBuilder
        .mockReturnValueOnce(createSelectQb(sampleUser))
        .mockReturnValueOnce(createSelectQb({ id: 'other-user' }));

      await expect(
        service.update('user-uuid-1', { email: 'taken@coolmate.me' }),
      ).rejects.toThrow(ConflictException);
    });

    it('throws UnauthorizedException when no active user row is updated', async () => {
      mockUserRepo.createQueryBuilder
        .mockReturnValueOnce(createSelectQb(sampleUser))
        .mockReturnValueOnce(createUpdateQb(0));

      await expect(
        service.update('missing-user', { fullName: 'Test User' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
