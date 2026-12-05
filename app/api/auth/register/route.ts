import { NextResponse } from 'next/server';
import { randomUUID, randomBytes } from 'crypto';
import {
  createAccount,
  isEmailTaken,
  isMinecraftUsernameTaken,
  isTestMode,
  getPendingAccountByUsername,
  claimPendingAccount,
} from '@/lib/db';
import { hashPassword } from '@/lib/password';
import { isValidCountryCode } from '@/lib/countries';
import { sendVerificationEmail } from '@/lib/email';
import { accountsEnabled } from '@/lib/featureFlags';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MC_USERNAME_RE = /^[A-Za-z0-9_]{3,16}$/; // valid Java-edition username shape

export async function POST(request: Request) {
  if (!accountsEnabled()) {
    return NextResponse.json(
      { error: 'Accounts aren\'t live yet — apply for a test in our Discord instead.' },
      { status: 503 }
    );
  }

  if (isTestMode()) {
    return NextResponse.json(
      { error: 'Registration is unavailable while the site is running in test mode (USE_TEST_DATA). Set USE_TEST_DATA=false and fill in the TURSO_* variables in .env.local.' },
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
  const displayName = String(body.displayName ?? '').trim();
  const rawMinecraftUsername = String(body.minecraftUsername ?? '').trim();
  const minecraftUsername = rawMinecraftUsername || null;
  const rawCountryCode = String(body.countryCode ?? '').trim().toUpperCase();
  const countryCode = rawCountryCode || null;
  const password = String(body.password ?? '');
  const confirmPassword = String(body.confirmPassword ?? '');

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (displayName.length < 2 || displayName.length > 32) {
    return NextResponse.json({ error: 'Display name must be between 2 and 32 characters.' }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
  }
  if (password !== confirmPassword) {
    return NextResponse.json({ error: 'Passwords do not match.' }, { status: 400 });
  }
  if (minecraftUsername && !MC_USERNAME_RE.test(minecraftUsername)) {
    return NextResponse.json({ error: 'Minecraft username must be 3-16 characters (letters, numbers, underscore).' }, { status: 400 });
  }
  if (countryCode && !isValidCountryCode(countryCode)) {
    return NextResponse.json({ error: 'Please choose a valid country.' }, { status: 400 });
  }

  if (await isEmailTaken(email)) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
  }
  if (minecraftUsername && (await isMinecraftUsernameTaken(minecraftUsername))) {
    return NextResponse.json({ error: 'This Minecraft username is already linked to another account.' }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);

  // If someone already linked this Minecraft username via the Discord bot
  // (/forceauth, or the ticket "enter Minecraft name" button) before ever
  // registering here, that created a "pending" reservation row holding
  // their Discord link and whatever rank/admin/tester data a tester
  // already gave them. Registering under that same username claims that
  // SAME row instead of creating a brand-new, disconnected account — so
  // none of that data is lost or left orphaned.
  const pending = minecraftUsername ? await getPendingAccountByUsername(minecraftUsername) : null;

  // Not logged in yet after this — the account only becomes usable once
  // the link below is opened (see /api/auth/verify-email), so nobody can
  // register (or claim a pending account) with an email address that
  // isn't actually theirs.
  const emailVerificationToken = randomBytes(32).toString('hex');
  const emailVerificationTokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h
  // SITE_URL should be set in .env.local once this is live (see
  // .env.local.example) — falls back to localhost for local dev.
  const origin = process.env.SITE_URL || 'http://localhost:3000';
  const verifyUrl = `${origin}/api/auth/verify-email?token=${emailVerificationToken}`;

  try {
    if (pending) {
      await claimPendingAccount({
        id: pending.id,
        email,
        passwordHash,
        displayName,
        countryCode: countryCode ?? pending.countryCode,
        emailVerificationToken,
        emailVerificationTokenExpiresAt,
      });
      // Fire-and-forget — a flaky email provider should never fail/slow
      // down registration itself (see lib/email.ts).
      void sendVerificationEmail(email, displayName, verifyUrl);
      return NextResponse.json(
        { verificationEmailSent: true, email },
        { status: 201 }
      );
    }

    const id = randomUUID();
    await createAccount({
      id,
      email,
      passwordHash,
      displayName,
      minecraftUsername,
      countryCode,
      emailVerificationToken,
      emailVerificationTokenExpiresAt,
    });
    void sendVerificationEmail(email, displayName, verifyUrl);
    return NextResponse.json(
      { verificationEmailSent: true, email },
      { status: 201 }
    );
  } catch (err) {
    console.error('register: createAccount failed', err);
    return NextResponse.json({ error: 'Could not create your account. Please try again.' }, { status: 500 });
  }
}
