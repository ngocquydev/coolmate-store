import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { UserGender } from '../enums/user.enum.js';
import { UpdateUserDto } from './update-user.dto.js';

const pipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
});

function validateUpdatePayload(payload: Record<string, unknown>) {
  return pipe.transform(payload, {
    type: 'body',
    metatype: UpdateUserDto,
  }) as Promise<UpdateUserDto>;
}

describe('UpdateUserDto', () => {
  it('accepts valid full profile payload and normalizes email and trimmed strings', async () => {
    const result = await validateUpdatePayload({
      fullName: '  Nguyễn Ngọc Quý  ',
      email: '  Quy.Nguyen@Coolmate.ME ',
      phone: ' 0901234567 ',
      gender: UserGender.MALE,
      birthday: '02/07/2000',
      height: 172,
      weight: 64,
    });

    expect(result).toBeInstanceOf(UpdateUserDto);
    expect(result.fullName).toBe('Nguyễn Ngọc Quý');
    expect(result.email).toBe('quy.nguyen@coolmate.me');
    expect(result.phone).toBe('0901234567');
    expect(result.gender).toBe(UserGender.MALE);
    expect(result.birthday).toBe('02/07/2000');
    expect(result.height).toBe(172);
    expect(result.weight).toBe(64);
  });

  it('accepts empty partial payload and nullable profile fields', async () => {
    await expect(validateUpdatePayload({})).resolves.toEqual({});

    const cleared = await validateUpdatePayload({
      email: null,
      phone: null,
      gender: null,
      birthday: null,
      height: null,
      weight: null,
    });

    expect(cleared).toMatchObject({
      email: null,
      phone: null,
      gender: null,
      birthday: null,
      height: null,
      weight: null,
    });
  });

  it('rejects null or too-short fullName', async () => {
    await expect(validateUpdatePayload({ fullName: null })).rejects.toThrow(
      BadRequestException,
    );
    await expect(validateUpdatePayload({ fullName: ' A ' })).rejects.toThrow(
      BadRequestException,
    );
  });

  it('rejects invalid email, phone, gender, birthday, height, and weight', async () => {
    const currentYear = new Date().getFullYear();
    const invalidPayloads: Record<string, unknown>[] = [
      { email: 'not-an-email' },
      { phone: '12345' },
      { gender: 'unknown' },
      { birthday: '31/02/2000' },
      { birthday: '2000-02-31' },
      { birthday: `01/01/${currentYear}` },
      { birthday: `${currentYear}-01-01` },
      { birthday: `10/05/${currentYear + 1}` },
      { birthday: '31/12/1899' },
      { height: 99 },
      { height: 251 },
      { height: 170.5 },
      { weight: 29 },
      { weight: 201 },
    ];

    for (const payload of invalidPayloads) {
      await expect(validateUpdatePayload(payload)).rejects.toThrow(
        BadRequestException,
      );
    }
  });

  it('rejects restricted or non-whitelisted fields such as role, authProvider, coolclubTier, coolcashBalance, and avatarUrl', async () => {
    const restrictedPayloads: Record<string, unknown>[] = [
      { role: 'admin' },
      { authProvider: 'google' },
      { coolclubTier: 'platinum' },
      { coolcashBalance: 999999 },
      { coolcashPending: 50000 },
      { totalSpent: 5000000 },
      { avatarUrl: 'https://example.com/a.png' },
    ];

    for (const payload of restrictedPayloads) {
      await expect(validateUpdatePayload(payload)).rejects.toThrow(
        BadRequestException,
      );
    }
  });
});
