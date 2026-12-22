import { maskSensitiveData, REDACTED_VALUE } from './pii-mask.util.js';

describe('maskSensitiveData', () => {
  it('masks sensitive keys recursively while preserving safe fields', () => {
    const input = {
      email: 'user@coolmate.me',
      password: 'super-secret-password',
      headers: {
        authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig',
        cookie: 'session=abc123',
        'x-request-id': 'req_123456',
      },
      payment: {
        cardNumber: '4111-1111-1111-1111',
        cvv: '123',
        amount: 459000,
      },
    };

    const masked = maskSensitiveData(input);

    expect(masked.email).toBe('user@coolmate.me');
    expect(masked.password).toBe(REDACTED_VALUE);
    expect(masked.headers.authorization).toBe(REDACTED_VALUE);
    expect(masked.headers.cookie).toBe(REDACTED_VALUE);
    expect(masked.headers['x-request-id']).toBe('req_123456');
    expect(masked.payment.cardNumber).toBe(REDACTED_VALUE);
    expect(masked.payment.cvv).toBe(REDACTED_VALUE);
    expect(masked.payment.amount).toBe(459000);
  });

  it('masks inline Bearer tokens in plain strings and handles circular references', () => {
    expect(maskSensitiveData('Bearer secret-jwt-token')).toBe(
      `Bearer ${REDACTED_VALUE}`,
    );

    const circular: Record<string, unknown> = { name: 'node' };
    circular.self = circular;

    const masked = maskSensitiveData(circular);
    expect(masked.name).toBe('node');
    expect(masked.self).toBe('[Circular]');
  });
});
