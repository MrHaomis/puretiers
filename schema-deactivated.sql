-- =====================================================================
-- Schema for the SECOND, separate Turso database that holds
-- deactivated accounts' data in cold storage.
--
-- This database is never touched by the website's normal read/write
-- paths and never by the Discord bot — the only code that ever writes
-- to it is lib/archive-db.ts (called once, when an account is
-- deactivated), and the only code that ever reads from or deletes from
-- it is scripts/restore-deactivated-account.mjs, run manually by an
-- admin. Nothing here is ever queried automatically.
--
-- Apply this once, against the NEW database (not the main one):
--   turso db shell puretiers-deactivated < schema-deactivated.sql
-- =====================================================================

CREATE TABLE IF NOT EXISTS archived_accounts (
  account_id      TEXT PRIMARY KEY,
  email           TEXT NOT NULL,
  archived_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Everything below is a JSON-encoded snapshot of that account's rows
  -- at the moment it was deactivated, taken out of the main database
  -- (see lib/archive-db.ts / deactivateAccount in lib/db.ts). Restoring
  -- re-inserts these back into the main database's tables.
  account_json    TEXT NOT NULL,              -- the purepixz_accounts row as it was
  ranks_json      TEXT NOT NULL DEFAULT '[]', -- puretiers_ranks rows
  testers_json    TEXT NOT NULL DEFAULT '[]', -- puretiers_testers rows
  admins_json     TEXT NOT NULL DEFAULT '[]', -- purepixz_admins row, if any
  cosmetics_json  TEXT NOT NULL DEFAULT '[]'  -- purepixz_cosmetics row
);

CREATE INDEX IF NOT EXISTS idx_archived_accounts_email ON archived_accounts(email);
