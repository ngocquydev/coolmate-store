import { type TransformFnParams } from 'class-transformer';

/** Trims leading and trailing whitespace when the incoming DTO value is a string. */
export function trimString({ value }: TransformFnParams): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

/** Trims whitespace and lowercases string email values for DTO normalization. */
export function normalizeEmail(params: TransformFnParams): unknown {
  const trimmed = trimString(params);
  return typeof trimmed === 'string' ? trimmed.toLowerCase() : trimmed;
}

/** Trims optional text and converts blank/missing values to null for database storage. */
export function normalizeNullableText(value?: string | null): string | null {
  return value?.trim() || null;
}

/** Trims and lowercases optional identifiers (username, email), returning null when blank. */
export function normalizeNullableIdentifier(
  value?: string | null,
): string | null {
  const trimmed = normalizeNullableText(value);
  return trimmed ? trimmed.toLowerCase() : null;
}

/** Returns a shallow copy containing only properties whose value is not undefined. */
export function omitUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}
