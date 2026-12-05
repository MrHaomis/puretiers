-- =====================================================================
-- Migration 005: case-insensitive uniqueness on email / minecraft_username
--
-- Bug fix: purepixz_accounts.email and .minecraft_username are declared
-- plain UNIQUE (case-SENSITIVE) in schema.sql, but every application
-- lookup (isEmailTaken, isMinecraftUsernameTaken, getAccountByEmail,
-- getPendingAccountByUsername in lib/db.ts) already compares them
-- COLLATE NOCASE. That mismatch meant two registrations racing with the
-- same email/username in different casing (e.g. "User@x.com" vs
-- "user@x.com") could both pass the app's pre-insert check and both
-- succeed at the database level, silently creating two accounts where
-- the app everywhere else treats that email/username as one.
--
-- These two indexes close that gap at the database level — a genuinely
-- case-insensitive UNIQUE constraint, separate from (and in addition to)
-- the existing plain UNIQUE columns, which are left untouched since
-- SQLite/Turso can't change a column's declared collation in place
-- without rebuilding the table.
--
-- Safe to run more than once (CREATE UNIQUE INDEX IF NOT EXISTS). If any
-- case-variant duplicates already exist in the live data, this will fail
-- with a UNIQUE constraint error naming the conflict — resolve those
-- rows manually (merge or rename one of them) before re-running.
-- =====================================================================

CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_email_nocase
  ON purepixz_accounts(email COLLATE NOCASE);

CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_minecraft_username_nocase
  ON purepixz_accounts(minecraft_username COLLATE NOCASE)
  WHERE minecraft_username IS NOT NULL;
