-- =====================================================================
-- Migration 006: bug/issue reports
--
-- Adds a plain table to hold bug reports submitted from the new /issues
-- page on the website (and, indirectly, from the "Report an issue"
-- button in the Minecraft mod's settings screen, which just opens that
-- page in the player's browser).
--
-- Reports can come from a signed-in account (account_id set) or from an
-- anonymous visitor (account_id NULL, reporter_name holds whatever they
-- typed in as a free-text "who should we contact" field instead). Either
-- way, title + description are always required.
--
-- This is a brand-new table (CREATE TABLE IF NOT EXISTS), not an ALTER
-- TABLE on something that already has rows, so it's safe to just run
-- directly — no backfill step needed.
--
-- Run with:
--   turso db shell <your-db-name> < migrations/006_issue_reports.sql
-- or:
--   node run-migration-006.mjs
-- =====================================================================

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS puretiers_issue_reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id    TEXT REFERENCES purepixz_accounts(id) ON DELETE SET NULL,
  reporter_name TEXT,
  title         TEXT NOT NULL,
  description   TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'wont_fix')),
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_issue_reports_status     ON puretiers_issue_reports(status);
CREATE INDEX IF NOT EXISTS idx_issue_reports_created_at ON puretiers_issue_reports(created_at DESC);
