import crypto from 'node:crypto';

export function hashPassword(plainPassword: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(plainPassword, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(
  plainPassword: string,
  storedHash: string,
): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) {
    return false;
  }
  const derivedKey = crypto.scryptSync(plainPassword, salt, 64);
  const storedKey = Buffer.from(keyHex, 'hex');
  if (derivedKey.length !== storedKey.length) {
    return false;
  }
  return crypto.timingSafeEqual(derivedKey, storedKey);
}
