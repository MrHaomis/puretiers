-- =====================================================================
-- Migration 004: email verification on registration
--
-- Stops anyone from creating an account with an email address they
-- don't actually own: new registrations are no longer logged in
-- immediately. Instead a one-time link is emailed to the address they
-- gave, and only opening that link marks the account verified — only
-- verified accounts can log in (see app/api/auth/login/route.ts).
--
-- Every row that already exists at the moment this migration runs gets
-- explicitly backfilled as already-verified in a separate UPDATE below
-- (nobody who could already log in gets locked out). Application code
-- (createAccount / claimPendingAccount in lib/db.ts) always writes an
-- explicit NULL for brand-new rows going forward, so only future
-- registrations actually require verification.
--
-- NOTE: the column itself can't have "DEFAULT CURRENT_TIMESTAMP" —
-- SQLite's ALTER TABLE ADD COLUMN specifically forbids a non-constant
-- default (CURRENT_TIMESTAMP, CURRENT_DATE, CURRENT_TIME, random(), …),
-- even though a CREATE TABLE column is allowed one. That's why this is
-- an ADD COLUMN with no default, immediately followed by a one-time
-- UPDATE to backfill existing rows (see run-migration-004.mjs, which
-- only runs that UPDATE the first time — never again once applied, so
-- it can't later re-stamp a genuinely-still-unverified new signup).
--
-- Safe to run exactly once against the live database — SQLite has no
-- "ADD COLUMN IF NOT EXISTS", so running this a second time errors with
-- "duplicate column name", which just means it already applied.
-- =====================================================================

ALTER TABLE purepixz_accounts ADD COLUMN email_verified_at DATETIME;
UPDATE purepixz_accounts SET email_verified_at = CURRENT_TIMESTAMP WHERE email_verified_at IS NULL;

ALTER TABLE purepixz_accounts ADD COLUMN email_verification_token TEXT;
ALTER TABLE purepixz_accounts ADD COLUMN email_verification_token_expires_at DATETIME;

CREATE INDEX IF NOT EXISTS idx_accounts_email_verification_token ON purepixz_accounts(email_verification_token);
