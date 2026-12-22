export const REDACTED_VALUE = '[REDACTED]';

const SENSITIVE_KEY_PATTERNS = [
  'password',
  'passwd',
  'secret',
  'token',
  'authorization',
  'cookie',
  'otp',
  'cvv',
  'cardnumber',
  'creditcard',
  'apikey',
  'api_key',
  'privatekey',
  'private_key',
];

export function isSensitiveKey(key: string): boolean {
  const normalized = key.toLowerCase().replaceAll('-', '');
  return SENSITIVE_KEY_PATTERNS.some((pattern) => normalized.includes(pattern));
}

export function maskStringValue(value: string): string {
  if (/^bearer\s+\S+/i.test(value)) {
    return `Bearer ${REDACTED_VALUE}`;
  }
  return value;
}
