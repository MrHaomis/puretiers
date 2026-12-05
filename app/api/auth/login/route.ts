import { NextResponse } from 'next/server';
import { getAccountByEmail, isTestMode } from '@/lib/db';
import { verifyPassword } from '@/lib/password';
import { createSessionCookie } from '@/lib/auth';
import { accountsEnabled } from '@/lib/featureFlags';

export async function POST(request: Request) {
  if (!accountsEnabled()) {
    return NextResponse.json(
      { error: 'Accounts aren\'t live yet — apply for a test in our Discord instead.' },
      { status: 503 }
    );
  }

  if (isTestMode()) {
    return NextResponse.json(
      { error: 'Login is unavailable while the site is running in test mode (USE_TEST_DATA). Set USE_TEST_DATA=false and fill in the TURSO_* variables in .env.local.' },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const email = String(body.email ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  // Login only ever reads — it uses the read-only Turso client (via
  // getAccountByEmail in lib/db.ts), never the write client.
  const account = await getAccountByEmail(email);

  // Same generic error whether the email doesn't exist or the password is
  // wrong, so a failed attempt never reveals which account exists.
  const genericError = NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  if (!account) return genericError;

  const valid = await verifyPassword(password, account.passwordHash);
  if (!valid) return genericError;

  // Both checks below are only shown once the password has already been
  // verified correct, so neither ever leaks anything to someone who
  // doesn't already know the account's real password.
  if (!account.emailVerifiedAt) {
    return NextResponse.json(
      { error: 'Please verify your email first — check your inbox for the link we sent when you registered.' },
      { status: 403 },
    );
  }

  if (account.status === 'deactivated') {
    return NextResponse.json(
      { error: 'This account has been deactivated. Contact support to reactivate it.' },
      { status: 403 },
    );
  }

  createSessionCookie({
    accountId: account.id,
    email: account.email,
    displayName: account.displayName,
    minecraftUsername: account.minecraftUsername,
  });

  return NextResponse.json({
    account: {
      id: account.id,
      email: account.email,
      displayName: account.displayName,
      minecraftUsername: account.minecraftUsername,
    },
  });
}
