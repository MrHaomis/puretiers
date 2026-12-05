import { NextResponse } from 'next/server';
import { getAccountByVerificationToken, verifyAccountEmail } from '@/lib/db';
import { sendWelcomeEmail } from '@/lib/email';

/**
 * The link emailed by /api/auth/register. Opening it is what actually
 * verifies the address — a plain GET, no confirm button — because
 * unlike account deletion, verifying an email has no destructive side
 * effect: a mail client or security scanner opening this link first
 * does no harm (worst case, the real owner's email gets verified a
 * little early).
 */
export async function GET(request: Request) {
  const origin = process.env.SITE_URL || 'http://localhost:3000';
  const token = new URL(request.url).searchParams.get('token');

  if (!token) {
    return NextResponse.redirect(`${origin}/auth?verified=0&reason=missing`);
  }

  const match = await getAccountByVerificationToken(token);
  if (!match) {
    return NextResponse.redirect(`${origin}/auth?verified=0&reason=invalid`);
  }
  if (match.tokenExpiresAt.getTime() < Date.now()) {
    return NextResponse.redirect(`${origin}/auth?verified=0&reason=expired`);
  }

  await verifyAccountEmail(match.id);
  // Fire-and-forget, same as every other email in lib/email.ts — never
  // blocks or fails the verification itself.
  void sendWelcomeEmail(match.email, match.displayName);

  return NextResponse.redirect(`${origin}/auth?verified=1`);
}
