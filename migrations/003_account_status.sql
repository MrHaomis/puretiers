-- =====================================================================
-- Migration 003: account status + self-service deletion
--
-- Adds what the "My Account" self-service page needs on top of the
-- existing purepixz_accounts row:
--
--  - status: 'active' | 'deactivated'. A deactivated account can no
--    longer log in, and disappears from every public listing (tierlist,
--    testers roster, player profile) until a PurePixz admin manually
--    reactivates it (no self-service reactivation — the account page
--    tells the person to contact support, same as a real "frozen"
--    account elsewhere).
--  - deletion_token / deletion_token_expires_at: a one-time, time-limited
--    token emailed to the account's own address when someone clicks
--    "Delete account". The account is only ever actually deleted once
--    that exact link is opened AND confirmed on the page it leads to —
--    never by the request itself — specifically so an email client or
--    security scanner that "pre-visits" links in an inbox can never
--    trigger a real deletion on its own.
--
-- Safe to run exactly once against the live database (plain ALTER TABLE
-- ADD COLUMN — SQLite has no "ADD COLUMN IF NOT EXISTS", so running this
-- a second time will error with "duplicate column name", which is fine:
-- that error means it already applied, nothing more needs to happen).
-- =====================================================================

ALTER TABLE purepixz_accounts ADD COLUMN status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'deactivated'));
ALTER TABLE purepixz_accounts ADD COLUMN deletion_token TEXT;
ALTER TABLE purepixz_accounts ADD COLUMN deletion_token_expires_at DATETIME;

CREATE INDEX IF NOT EXISTS idx_accounts_status ON purepixz_accounts(status);
