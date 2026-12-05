import { Resend } from 'resend';

/**
 * Transactional email, via Resend (https://resend.com).
 *
 * Needs two env vars in .env.local:
 *   RESEND_API_KEY=re_...
 *   EMAIL_FROM="PureTiers <noreply@yourdomain.com>"
 *
 * Without RESEND_API_KEY set, every function here just logs to the
 * console and returns instead of throwing — so registration/account
 * actions keep working in dev even before email is configured. Nothing
 * in the rest of the app should ever crash because an email failed to
 * send; these are always "best effort, fire and forget" from the
 * caller's side.
 */

let _resend: Resend | null = null;

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!_resend) _resend = new Resend(apiKey);
  return _resend;
}

function getFromAddress(): string {
  // resend.dev is Resend's own shared test domain — it works with zero
  // setup (no DNS records), but ONLY ever delivers to the email address
  // you signed up to Resend with. Real players' inboxes need EMAIL_FROM
  // set to an address on a domain you've verified in the Resend
  // dashboard (Domains -> Add Domain -> add the DNS records it gives
  // you). See the project README for the full walkthrough.
  return process.env.EMAIL_FROM || 'PureTiers <onboarding@resend.dev>';
}

async function send(to: string, subject: string, html: string): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    console.warn(`[email] RESEND_API_KEY not set — skipping email "${subject}" to ${to}.`);
    return;
  }
  try {
    const { error } = await resend.emails.send({ from: getFromAddress(), to, subject, html });
    if (error) console.error(`[email] Resend rejected "${subject}" to ${to}:`, error);
  } catch (err) {
    console.error(`[email] Failed to send "${subject}" to ${to}:`, err);
  }
}

function layout(title: string, bodyHtml: string): string {
  return `
    <div style="font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; background:#0a0a0c; padding:32px;">
      <div style="max-width:480px; margin:0 auto; background:#111214; border:1px solid #2a2a2e; border-radius:16px; padding:32px; color:#f5f5f5;">
        <p style="margin:0 0 20px; font-size:12px; font-weight:700; letter-spacing:0.2em; text-transform:uppercase; color:#22c55e;">PureTiers</p>
        <h1 style="margin:0 0 16px; font-size:22px; font-weight:800;">${title}</h1>
        ${bodyHtml}
        <p style="margin-top:32px; font-size:12px; color:#8a8a8e;">PureTiers — this is an automated message, please don't reply directly to it.</p>
      </div>
    </div>
  `;
}

/** Sent once, right after a brand-new account is created. */
export async function sendWelcomeEmail(to: string, displayName: string): Promise<void> {
  await send(
    to,
    'Welcome to PureTiers',
    layout(
      `Welcome, ${displayName}!`,
      `<p style="margin:0 0 12px; color:#c7c7cb; line-height:1.6;">
         Your PureTiers account has been created. Link your Minecraft
         username via Discord (<code>/verify</code>) if you haven't
         already, and apply for a test any time from the website.
       </p>`,
    ),
  );
}

/** Sent to the OLD email address right after someone changes their
 *  account email — a security notice, not a confirmation step, so it's
 *  sent after the change already happened (the change itself still
 *  requires the current password). */
export async function sendEmailChangedEmail(oldEmail: string, newEmail: string): Promise<void> {
  await send(
    oldEmail,
    'Your email address was changed — PureTiers',
    layout(
      'Email address changed',
      `<p style="margin:0 0 12px; color:#c7c7cb; line-height:1.6;">
         The email address on your PureTiers account was just changed
         to <strong>${newEmail}</strong>.
       </p>
       <p style="margin:0; color:#8a8a8e; line-height:1.6;">
         If this wasn't you, please contact support right away — your
         password may be compromised.
       </p>`,
    ),
  );
}

/** Sent to the NEW email address right after someone changes their
 *  account email — a plain confirmation (as opposed to
 *  sendEmailChangedEmail above, which is the security warning sent to
 *  the OLD address). Both are sent for every email change. */
export async function sendEmailChangeConfirmation(newEmail: string, oldEmail: string): Promise<void> {
  await send(
    newEmail,
    'This is now your PureTiers account email',
    layout(
      'Email address confirmed',
      `<p style="margin:0; color:#c7c7cb; line-height:1.6;">
         This address (<strong>${newEmail}</strong>) is now the email on
         your PureTiers account, replacing <strong>${oldEmail}</strong>.
       </p>`,
    ),
  );
}

/** Sent right after someone changes their account password — a security
 *  notice, same reasoning as sendEmailChangedEmail above. */
export async function sendPasswordChangedEmail(to: string): Promise<void> {
  await send(
    to,
    'Your password was changed — PureTiers',
    layout(
      'Password changed',
      `<p style="margin:0 0 12px; color:#c7c7cb; line-height:1.6;">
         The password on your PureTiers account was just changed.
       </p>
       <p style="margin:0; color:#8a8a8e; line-height:1.6;">
         If this wasn't you, please contact support right away.
       </p>`,
    ),
  );
}

/** Sent right after an account is deactivated (self-service — see
 *  deactivateAccountAction in app/account/actions.ts). */
export async function sendAccountDeactivatedEmail(to: string): Promise<void> {
  await send(
    to,
    'Your account has been deactivated — PureTiers',
    layout(
      'Account deactivated',
      `<p style="margin:0 0 12px; color:#c7c7cb; line-height:1.6;">
         Your PureTiers account has been deactivated. It no longer
         appears on the website and you won't be able to sign back in.
       </p>
       <p style="margin:0; color:#8a8a8e; line-height:1.6;">
         If you'd like it reactivated, please contact support.
       </p>`,
    ),
  );
}

/**
 * Sent right after registration, instead of logging the person in
 * immediately — opening the link is what actually verifies the email
 * address and is the only way login is allowed afterwards (see
 * app/api/auth/verify-email/route.ts and app/api/auth/login/route.ts).
 * This is deliberately a plain one-click link, not a confirm-button page
 * like account deletion: verifying an email has no destructive side
 * effect, so it's fine even if a mail client or scanner opens it first.
 */
export async function sendVerificationEmail(to: string, displayName: string, verifyUrl: string): Promise<void> {
  await send(
    to,
    'Verify your email — PureTiers',
    layout(
      `Welcome, ${displayName}!`,
      `<p style="margin:0 0 20px; color:#c7c7cb; line-height:1.6;">
         One last step: confirm this is really your email address so you
         can log in. This link expires in 24 hours.
       </p>
       <a href="${verifyUrl}"
          style="display:inline-block; background:#22c55e; color:#06230f; font-weight:700; text-decoration:none; padding:12px 24px; border-radius:999px;">
         Verify email
       </a>
       <p style="margin:20px 0 0; color:#8a8a8e; line-height:1.6;">
         If you didn't create this account, just ignore this email —
         nothing happens unless this link is opened.
       </p>`,
    ),
  );
}

/**
 * Sent when someone requests account deletion. The link only lands on a
 * confirmation page — opening it does NOT delete anything by itself,
 * only submitting the "Yes, delete my account" button on that page does
 * (see app/account/delete-confirm/page.tsx). That's deliberate: some
 * email clients and security scanners automatically open every link in
 * an inbox once to check it's safe, and a plain GET-deletes-it link
 * would get destroyed by that, not by the account owner.
 */
export async function sendAccountDeletionEmail(to: string, confirmUrl: string): Promise<void> {
  await send(
    to,
    'Confirm account deletion — PureTiers',
    layout(
      'Delete your account?',
      `<p style="margin:0 0 20px; color:#c7c7cb; line-height:1.6;">
         Someone (hopefully you) asked to permanently delete this PureTiers
         account. This cannot be undone — your ranks, tester status and
         profile will be gone for good. This link expires in 1 hour.
       </p>
       <a href="${confirmUrl}"
          style="display:inline-block; background:#22c55e; color:#06230f; font-weight:700; text-decoration:none; padding:12px 24px; border-radius:999px;">
         Review deletion
       </a>
       <p style="margin:20px 0 0; color:#8a8a8e; line-height:1.6;">
         If you didn't request this, ignore this email — nothing happens
         unless you open that link AND confirm on the page it leads to.
       </p>`,
    ),
  );
}
