-- =====================================================================
-- Migration 002 — Admins + Testers, and cleanup of the original demo data
-- =====================================================================
-- Run with (one single command, in a real Terminal — not the Turso
-- website's "Edit Data" tab):
--   turso db shell <your-db-name> < migrations/002_admins_testers.sql
--
-- This version never assumes a fixed account id for MrHaomis/ItsLucaMC —
-- it always looks accounts up by minecraft_username and only creates a
-- new account when none exists yet. That matters because a REAL account
-- for either of them may already exist (e.g. self-registered through
-- /auth with its own randomly generated id) — this script finds and uses
-- whatever already exists instead of assuming a specific id, so it can
-- never hit a FOREIGN KEY error from a mismatched id again. It also never
-- overwrites the password/email of an account that already existed before
-- this script ran — a real person's real chosen password is never touched.
--
-- Safe to run more than once: every step checks first, so re-running
-- never duplicates rows or errors out.
--
-- What this does, in order:
--   1. Creates purepixz_admins (overall — admins apply across every
--      PurePixz product) and puretiers_testers (PureTiers-specific — one
--      row per account+kit, since a tester is authorized per kit, exactly
--      like puretiers_ranks).
--   2. MrHaomis: if an account named 'MrHaomis' already exists (however it
--      was created), nothing changes about it. Otherwise, if the original
--      placeholder seed account 'Haomi' still exists, it's renamed to
--      'MrHaomis' and given a real, working login password (the original
--      seed's password_hash was a non-functional placeholder, not an
--      actual scrypt hash). If neither exists at all, a brand-new
--      'MrHaomis' account is created with that same working password.
--      If a real 'MrHaomis' account already exists AND the old fake
--      'Haomi' placeholder is still separately sitting in the table, the
--      leftover fake 'Haomi' row is deleted (it would otherwise be a
--      duplicate, unusable, fake account).
--   3. ItsLucaMC: if an account already exists under that name, it's left
--      completely untouched (no password/email changes). Otherwise a new
--      account is created with a real, working temporary password.
--   4. Marks whichever account is named 'MrHaomis' as 'owner' and
--      whichever is named 'ItsLucaMC' as 'admin' in purepixz_admins.
--   5. Marks the 'ItsLucaMC' account as a tester for the 9 kits you
--      listed.
--   6. Deletes every other fake/demo account ever invented as sample data
--      (Skyline_PvP, NordicFrost, RustyAnvil) entirely — ON DELETE CASCADE
--      removes their puretiers_ranks + purepixz_cosmetics rows
--      automatically.
--   7. Deletes MrHaomis's own fake puretiers_ranks rows from the original
--      demo seed — fictional sample data that shouldn't stay attached to
--      a real, identified admin. (Only relevant the first time — don't
--      re-run this file after real tier placements exist for MrHaomis, or
--      it will remove those too.)
--
-- IMPORTANT — only for an account THIS SCRIPT creates from scratch (i.e.
-- no account by that name existed at all before), the temporary password
-- is:
--   MrHaomis  / email admin1@example.invalid       / temp password: REDACTED-TEMP-PASSWORD-1
--   ItsLucaMC / email admin2@example.invalid   / temp password: REDACTED-TEMP-PASSWORD-2
-- If an account under that name already existed (e.g. a real self-service
-- registration), its existing password is untouched and these temporary
-- passwords do NOT apply to it.
--
-- Admin/Tester status is ONLY ever set this way — by running SQL directly
-- against the database. There is no checkbox anywhere on the site (not at
-- registration, not anywhere else) that lets an account grant itself admin
-- or tester status. Once set here, it shows automatically as a badge on
-- that player's /player/[username] profile page.
-- =====================================================================

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------
-- 1. New tables (idempotent already — IF NOT EXISTS)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS purepixz_admins (
  account_id TEXT PRIMARY KEY REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  role       TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('owner', 'admin', 'moderator')),
  granted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS puretiers_testers (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id TEXT NOT NULL REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  kit_slug   TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT 'tester' CHECK (role IN ('head_tester', 'tester')),
  granted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (account_id, kit_slug)
);

CREATE INDEX IF NOT EXISTS idx_testers_account_id ON puretiers_testers(account_id);
CREATE INDEX IF NOT EXISTS idx_testers_kit_slug ON puretiers_testers(kit_slug);

-- ---------------------------------------------------------------------
-- 2. MrHaomis
-- ---------------------------------------------------------------------

-- 2a. Rename the old placeholder 'Haomi' to 'MrHaomis' + give it a real
--     working password — but only if no separate real 'MrHaomis' account
--     already exists.
UPDATE purepixz_accounts
SET minecraft_username = 'MrHaomis',
    password_hash = 'scrypt:REDACTED-SALT-1:REDACTED-HASH-1'
WHERE minecraft_username = 'Haomi' COLLATE NOCASE
  AND NOT EXISTS (SELECT 1 FROM purepixz_accounts WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE);

-- 2b. If a real 'MrHaomis' account already existed separately, the old
--     fake 'Haomi' placeholder is now a leftover duplicate — remove it.
DELETE FROM purepixz_accounts
WHERE minecraft_username = 'Haomi' COLLATE NOCASE
  AND EXISTS (SELECT 1 FROM purepixz_accounts WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE);

-- 2c. If NEITHER 'MrHaomis' nor 'Haomi' exists at all, create a brand-new
--     MrHaomis account with a real working temporary password. Uses a
--     freshly generated random id (never a hardcoded one), so this can
--     never collide with — or mismatch — a real account's id.
INSERT INTO purepixz_accounts (id, email, password_hash, display_name, minecraft_username)
SELECT lower(hex(randomblob(16))),
       'admin1@example.invalid',
       'scrypt:REDACTED-SALT-1:REDACTED-HASH-1',
       'MrHaomis',
       'MrHaomis'
WHERE NOT EXISTS (
  SELECT 1 FROM purepixz_accounts WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE OR minecraft_username = 'Haomi' COLLATE NOCASE
);

-- 2d. Make sure MrHaomis has a cosmetics row (every account should have
--     exactly one).
INSERT INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics)
SELECT id, '[]', '{}' FROM purepixz_accounts
WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE
  AND id NOT IN (SELECT account_id FROM purepixz_cosmetics);

-- ---------------------------------------------------------------------
-- 3. ItsLucaMC — create only if no account by this name exists yet.
--    If one already exists (e.g. a real self-registration), it is left
--    completely untouched.
-- ---------------------------------------------------------------------
INSERT INTO purepixz_accounts (id, email, password_hash, display_name, minecraft_username)
SELECT lower(hex(randomblob(16))),
       'admin2@example.invalid',
       'scrypt:REDACTED-SALT-2:REDACTED-HASH-2',
       'ItsLucaMC',
       'ItsLucaMC'
WHERE NOT EXISTS (SELECT 1 FROM purepixz_accounts WHERE minecraft_username = 'ItsLucaMC' COLLATE NOCASE);

INSERT INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics)
SELECT id, '[]', '{}' FROM purepixz_accounts
WHERE minecraft_username = 'ItsLucaMC' COLLATE NOCASE
  AND id NOT IN (SELECT account_id FROM purepixz_cosmetics);

-- ---------------------------------------------------------------------
-- 4. Admins — resolved by username lookup every time, never a fixed id.
--    INSERT OR IGNORE: account_id is the primary key, so re-running (or
--    an account that's already an admin) is always a safe no-op.
-- ---------------------------------------------------------------------
INSERT OR IGNORE INTO purepixz_admins (account_id, role)
SELECT id, 'owner' FROM purepixz_accounts WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE;

INSERT OR IGNORE INTO purepixz_admins (account_id, role)
SELECT id, 'admin' FROM purepixz_accounts WHERE minecraft_username = 'ItsLucaMC' COLLATE NOCASE;

-- ---------------------------------------------------------------------
-- 5. ItsLucaMC — tester for these 9 kits. Resolved by username lookup;
--    INSERT OR IGNORE + UNIQUE(account_id, kit_slug) makes re-running
--    safe (only fills in any kit not already assigned).
-- ---------------------------------------------------------------------
INSERT OR IGNORE INTO puretiers_testers (account_id, kit_slug, role)
SELECT a.id, k.kit_slug, 'tester'
FROM purepixz_accounts a, (
  SELECT 'only-sword' AS kit_slug UNION ALL
  SELECT 'uhc' UNION ALL
  SELECT 'crystal' UNION ALL
  SELECT 'axe' UNION ALL
  SELECT 'diamond-crystal' UNION ALL
  SELECT 'creeper' UNION ALL
  SELECT 'netherite-pot' UNION ALL
  SELECT 'diamond-pot' UNION ALL
  SELECT 'spear-mace'
) k
WHERE a.minecraft_username = 'ItsLucaMC' COLLATE NOCASE;

-- ---------------------------------------------------------------------
-- 6. Remove every other fake/demo account ever invented as sample data
--    entirely (cascades to their puretiers_ranks + purepixz_cosmetics
--    rows). Matches zero rows (no error) if they're already gone.
-- ---------------------------------------------------------------------
DELETE FROM purepixz_accounts WHERE minecraft_username IN ('Skyline_PvP', 'NordicFrost', 'RustyAnvil');

-- ---------------------------------------------------------------------
-- 7. Remove MrHaomis's own fake tier placements from the original demo
--    seed (fictional data, now attached to a real admin).
-- ---------------------------------------------------------------------
DELETE FROM puretiers_ranks
WHERE account_id = (SELECT id FROM purepixz_accounts WHERE minecraft_username = 'MrHaomis' COLLATE NOCASE);

-- After this migration, the tier list will show zero ranked players until
-- real tier placements are entered — that's expected, it's the clean slate
-- the "remove the fake accounts" request asked for.
