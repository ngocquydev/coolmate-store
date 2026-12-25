import {
  REDACTED_VALUE,
  isSensitiveKey,
  maskStringValue,
} from '../../common/utils/pii.util.js';

export { REDACTED_VALUE };

function maskObject(value: object, seen: WeakSet<object>): unknown {
  if (value instanceof Date) return value.toISOString();
  if (value instanceof Error) {
    return {
      name: value.name,
      message: maskStringValue(value.message),
      stack: value.stack,
    };
  }
  if (seen.has(value)) return '[Circular]';
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => maskInternal(item, seen));
  }

  return Object.fromEntries(
    Object.entries(value).map(([key, entryValue]) => [
      key,
      isSensitiveKey(key) ? REDACTED_VALUE : maskInternal(entryValue, seen),
    ]),
  );
}

function maskInternal(value: unknown, seen: WeakSet<object>): unknown {
  if (value === null || typeof value !== 'object') {
    return typeof value === 'string' ? maskStringValue(value) : value;
  }
  return maskObject(value, seen);
}

export function maskSensitiveData<T>(input: T): T {
  return maskInternal(input, new WeakSet<object>()) as T;
}
