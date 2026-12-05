import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(scryptCallback);
const KEY_LENGTH = 64;

/**
 * Password hashing using Node's built-in `crypto.scrypt` — memory-hard,
 * industry-standard, and needs zero external dependencies.
 *
 * This project deliberately avoids bcryptjs/argon2 packages: the sandbox
 * this was built in has no working npm registry access, so every piece of
 * the auth system had to run on what's already installed (Node core +
 * @libsql/client + next/react, which were already in package.json). Swap
 * this file for bcryptjs/argon2 any time you like — nothing outside it
 * ever touches the hash format directly, every caller only ever calls
 * hashPassword()/verifyPassword().
 *
 * Stored format: `scrypt:<salt-hex>:<hash-hex>`
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = (await scrypt(password, salt, KEY_LENGTH)) as Buffer;
  return `scrypt:${salt}:${derivedKey.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hashHex] = parts;

  const hashBuffer = Buffer.from(hashHex, 'hex');
  const derivedKey = (await scrypt(password, salt, hashBuffer.length)) as Buffer;
  if (derivedKey.length !== hashBuffer.length) return false;

  return timingSafeEqual(derivedKey, hashBuffer);
}
