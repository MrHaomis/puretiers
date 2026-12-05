'use server';

import { randomBytes } from 'crypto';
import { getSession, createSessionCookie, clearSessionCookie } from '@/lib/auth';
import {
  getAccountById,
  updateAccountEmail,
  updateAccountPassword,
  deactivateAccount,
  isEmailTaken,
  isTestMode,
  setAccountDeletionToken,
  getAccountByDeletionToken,
  deleteAccountPermanently,
} from '@/lib/db';
import { hashPassword, verifyPassword } from '@/lib/password';
import {
  sendAccountDeletionEmail,
  sendEmailChangedEmail,
  sendEmailChangeConfirmation,
  sendPasswordChangedEmail,
  sendAccountDeactivatedEmail,
} from '@/lib/email';
import { accountsEnabled } from '@/lib/featureFlags';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ActionResult = { ok: true; message: string } | { ok: false; error: string };

// Bug fix: these Server Actions didn't check accountsEnabled() at all —
// unlike the register/login API routes and /account's own page-level
// redirect. If an admin flipped ACCOUNTS_ENABLED=false while someone
// already had /account open in their browser, that already-loaded page
// could still call any of these actions directly (change email/password,
// deactivate, request/confirm deletion), bypassing the flag entirely.
// Every action below now refuses up front, same message/shape as the
// existing isTestMode() guard.
const ACCOUNTS_DISABLED_ERROR: ActionResult = {
  ok: false,
  error: "Accounts aren't live yet.",
};

/** Every action below re-reads the account from the session cookie
 *  itself (never trusts an id the client might pass in), so a signed-in
 *  person can only ever act on their OWN account. */
async function requireAccount() {
  const session = getSession();
  if (!session) return null;
  return getAccountById(session.accountId);
}

export async function changeEmailAction(currentPassword: string, newEmail: string): Promise<ActionResult> {
  if (!accountsEnabled()) return ACCOUNTS_DISABLED_ERROR;
  if (isTestMode()) return { ok: false, error: 'Account changes are unavailable while the site is running in test mode.' };

  const account = await requireAccount();
  if (!account) return { ok: false, error: 'You need to be signed in.' };

  const email = newEmail.trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email address.' };

  const valid = await verifyPassword(currentPassword, account.passwordHash);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };

  if (email !== account.email && (await isEmailTaken(email))) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  await updateAccountEmail(account.id, email);
  // Keep the session cookie's email in sync immediately, without
  // requiring the person to log in again.
  createSessionCookie({
    accountId: account.id,
    email,
    displayName: account.displayName,
    minecraftUsername: account.minecraftUsername,
  });
  // Security notice to the OLD address, plain confirmation to the NEW
  // one — both fire-and-forget, never block or fail the change itself
  // (see lib/email.ts).
  void sendEmailChangedEmail(account.email, email);
  void sendEmailChangeConfirmation(email, account.email);

  return { ok: true, message: 'Your email address has been updated.' };
}

export async function changePasswordAction(currentPassword: string, newPassword: string): Promise<ActionResult> {
  if (!accountsEnabled()) return ACCOUNTS_DISABLED_ERROR;
  if (isTestMode()) return { ok: false, error: 'Account changes are unavailable while the site is running in test mode.' };

  const account = await requireAccount();
  if (!account) return { ok: false, error: 'You need to be signed in.' };

  if (newPassword.length < 8) return { ok: false, error: 'New password must be at least 8 characters.' };

  const valid = await verifyPassword(currentPassword, account.passwordHash);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };

  const newHash = await hashPassword(newPassword);
  await updateAccountPassword(account.id, newHash);
  void sendPasswordChangedEmail(account.email);

  return { ok: true, message: 'Your password has been changed.' };
}

export async function deactivateAccountAction(currentPassword: string): Promise<ActionResult> {
  if (!accountsEnabled()) return ACCOUNTS_DISABLED_ERROR;
  if (isTestMode()) return { ok: false, error: 'Account changes are unavailable while the site is running in test mode.' };

  const account = await requireAccount();
  if (!account) return { ok: false, error: 'You need to be signed in.' };

  const valid = await verifyPassword(currentPassword, account.passwordHash);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };

  await deactivateAccount(account.id);
  void sendAccountDeactivatedEmail(account.email);
  clearSessionCookie();

  return { ok: true, message: 'Your account has been deactivated and you have been signed out. Contact support to reactivate it.' };
}

/** Step 1 of deletion: just emails a one-time confirmation link. Nothing
 *  is deleted here — see confirmAccountDeletionAction below, which is
 *  the only place deleteAccountPermanently() is ever called. */
export async function requestAccountDeletionAction(currentPassword: string): Promise<ActionResult> {
  if (!accountsEnabled()) return ACCOUNTS_DISABLED_ERROR;
  if (isTestMode()) return { ok: false, error: 'Account changes are unavailable while the site is running in test mode.' };

  const account = await requireAccount();
  if (!account) return { ok: false, error: 'You need to be signed in.' };

  const valid = await verifyPassword(currentPassword, account.passwordHash);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };

  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  await setAccountDeletionToken(account.id, token, expiresAt);

  // SITE_URL should be set in .env.local once this is live, e.g.
  // SITE_URL=https://purepixz.gg — without it this falls back to
  // localhost, which is fine for testing locally but wrong in a link
  // that's actually emailed out from production.
  const origin = process.env.SITE_URL || 'http://localhost:3000';
  const confirmUrl = `${origin}/account/delete-confirm?token=${token}`;
  await sendAccountDeletionEmail(account.email, confirmUrl);

  return {
    ok: true,
    message: `A confirmation link was sent to ${account.email}. Your account is NOT deleted yet — nothing happens until you open that link and confirm.`,
  };
}

/** Step 2 of deletion — the only place an account actually gets deleted.
 *  Called from the "Yes, delete my account" button on
 *  app/account/delete-confirm/page.tsx, never from opening the link
 *  itself, so an email client/security scanner pre-visiting the link in
 *  someone's inbox can never trigger a real deletion on its own. */
export async function confirmAccountDeletionAction(token: string): Promise<ActionResult> {
  if (!accountsEnabled()) return ACCOUNTS_DISABLED_ERROR;
  if (isTestMode()) return { ok: false, error: 'Account changes are unavailable while the site is running in test mode.' };

  const match = await getAccountByDeletionToken(token);
  if (!match) return { ok: false, error: 'This link is invalid or has already been used.' };
  if (match.tokenExpiresAt.getTime() < Date.now()) {
    return { ok: false, error: 'This link has expired. Sign in and request a new one from your account page.' };
  }

  await deleteAccountPermanently(match.id);

  // If the browser confirming this happens to still be signed in as this
  // same account, log it out too.
  const session = getSession();
  if (session?.accountId === match.id) clearSessionCookie();

  return { ok: true, message: 'Your account has been permanently deleted.' };
}
