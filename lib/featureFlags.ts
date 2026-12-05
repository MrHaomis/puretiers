/**
 * Website accounts (register / login / account settings) are gated
 * behind this single flag so the site can go live — tier list, player
 * profiles, "Request a Test" via Discord — before the account system's
 * email side (verification, password reset, deletion confirmation) is
 * ready to use with real players, i.e. before a domain is verified in
 * Resend and SITE_URL is set.
 *
 * Nothing about the account system is deleted or touched by this — the
 * database, the Discord bot's pending-account creation, every
 * register/login/account route all still exist exactly as before. This
 * only hides the UI entry points (Navbar, /auth) and makes the register
 * and login API routes return a friendly "not yet" response instead of
 * actually creating/signing in an account, so nobody can end up with an
 * account whose email verification link doesn't work yet.
 *
 * Defaults to ENABLED (true) if the env var is unset, so nothing changes
 * unless you deliberately set ACCOUNTS_ENABLED=false in .env.local. Flip
 * it back to true (or just delete the line) once email is ready.
 */
export function accountsEnabled(): boolean {
  return process.env.ACCOUNTS_ENABLED !== 'false';
}
