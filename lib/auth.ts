import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE = 'px_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export interface SessionPayload {
  accountId: string;
  email: string;
  displayName: string;
  minecraftUsername: string | null;
}

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error('AUTH_SECRET is not set. Add a long random value to .env.local — see .env.local.example.');
  }
  return secret;
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function sign(payloadB64: string): string {
  return createHmac('sha256', getSecret()).update(payloadB64).digest('base64url');
}

/**
 * A small, dependency-free stand-in for a signed JWT: base64url(payload)
 * + "." + an HMAC-SHA256 signature over that payload, keyed by
 * AUTH_SECRET. Same properties that actually matter for a session cookie
 * — tamper-evident, only verifiable server-side, with a baked-in expiry
 * — without needing the `jose` package (this sandbox has no working npm
 * registry access to install it with; see the note in package.json).
 * Every caller outside this file only ever sees `SessionPayload`, so this
 * can be swapped for `jose` or any real JWT library later with no other
 * code changes.
 */
function encodeToken(payload: SessionPayload & { exp: number }): string {
  const body = base64url(JSON.stringify(payload));
  const signature = sign(body);
  return `${body}.${signature}`;
}

function decodeToken(token: string): (SessionPayload & { exp: number }) | null {
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;

  const expected = sign(body);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (typeof payload.exp !== 'number' || Date.now() >= payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Issues the session cookie. Only callable from a Server Action or Route
 *  Handler — Next.js only allows `cookies().set()` from those two places. */
export function createSessionCookie(payload: SessionPayload): void {
  const token = encodeToken({ ...payload, exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000 });
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/** Clears the session cookie (logout). Same Route Handler / Server Action
 *  restriction as createSessionCookie(). */
export function clearSessionCookie(): void {
  cookies().delete(SESSION_COOKIE);
}

/** Reads and verifies the current session. Safe to call anywhere — Server
 *  Components (e.g. the Navbar), Route Handlers, Server Actions — since it
 *  only reads the cookie. Returns null if there's no session, or it's
 *  missing, expired, or has been tampered with. */
export function getSession(): SessionPayload | null {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const decoded = decodeToken(token);
  if (!decoded) return null;

  const { exp: _exp, ...payload } = decoded;
  return payload;
}
