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

function isSensitiveKey(key: string): boolean {
  const normalized = key.toLowerCase().replaceAll('-', '');
  return SENSITIVE_KEY_PATTERNS.some((pattern) => normalized.includes(pattern));
}

function maskStringValue(value: string): string {
  if (/^bearer\s+\S+/i.test(value)) {
    return `Bearer ${REDACTED_VALUE}`;
  }
  return value;
}

function maskInternal(value: unknown, seen: WeakSet<object>): unknown {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === 'string') {
    return maskStringValue(value);
  }

  if (typeof value !== 'object') {
    return value;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (value instanceof Error) {
    return {
      name: value.name,
      message: maskStringValue(value.message),
      stack: value.stack,
    };
  }

  if (seen.has(value)) {
    return '[Circular]';
  }
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => maskInternal(item, seen));
  }

  const record = value as Record<string, unknown>;
  const masked: Record<string, unknown> = {};

  for (const [key, entryValue] of Object.entries(record)) {
    if (isSensitiveKey(key)) {
      masked[key] = REDACTED_VALUE;
    } else {
      masked[key] = maskInternal(entryValue, seen);
    }
  }

  return masked;
}

export function maskSensitiveData<T>(input: T): T {
  return maskInternal(input, new WeakSet<object>()) as T;
}
