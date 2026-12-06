-- =====================================================================
-- PurePixz — Central Database Schema
-- =====================================================================
-- One shared account system for the whole PurePixz ecosystem (PureTiers
-- today, Cosmetics and future products later). Conceptually mirrors an
-- "accounts/" folder with three areas per user — overall, puretiers,
-- cosmetics — implemented here as three normalized tables joined by
-- account_id, all with ON DELETE CASCADE so deleting an account cleans
-- up everywhere automatically.
--
-- Dialect: SQLite / libSQL (Turso). No secrets or credentials are
-- stored in this file — only schema (DDL) and example seed data (DML).
--
-- How to apply:
--   turso db shell <your-db-name> < schema.sql
--   (or paste this file's contents into the Turso web shell / dashboard
--   SQL console — both run plain SQLite statements.)
-- =====================================================================

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------
-- 1. purepixz_accounts   ("overall")
--    Central identity. Every user across every PurePixz product has
--    exactly one row here, regardless of which products they use.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS purepixz_accounts (
  id                        TEXT PRIMARY KEY,                 -- UUID v4
  email                     TEXT NOT NULL UNIQUE,
  password_hash             TEXT NOT NULL,                    -- bcrypt/argon2 hash — never plaintext
  display_name              TEXT NOT NULL,
  minecraft_username        TEXT UNIQUE,
  minecraft_uuid            TEXT UNIQUE,
  discord_id                TEXT UNIQUE,
  country_code              TEXT,                             -- ISO 3166-1 alpha-2, e.g. 'DE'
  -- 'deactivated': login blocked, hidden from every public listing, and
  -- only an admin can flip it back to 'active' — never self-service.
  status                    TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'deactivated')),
  -- One-time, time-limited token emailed on "Delete account". The row is
  -- only ever actually deleted once this exact token is confirmed on the
  -- page it leads to — never by the emailed link itself being opened —
  -- so an email client/security scanner pre-visiting the link can't
  -- trigger a real deletion. See migrations/003_account_status.sql.
  deletion_token            TEXT,
  deletion_token_expires_at DATETIME,
  -- Email verification on registration: NULL until the one-time link
  -- emailed at signup is opened. A NULL here blocks login (see
  -- app/api/auth/login/route.ts) so nobody can register with an email
  -- address they don't actually control. DEFAULT CURRENT_TIMESTAMP so a
  -- fresh install's seed accounts count as already-verified; application
  -- code always writes an explicit NULL for brand-new registrations.
  -- See migrations/004_email_verification.sql.
  email_verified_at                    DATETIME DEFAULT CURRENT_TIMESTAMP,
  email_verification_token             TEXT,
  email_verification_token_expires_at  DATETIME,
  created_at                DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at                DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_accounts_minecraft_username ON purepixz_accounts(minecraft_username);
CREATE INDEX IF NOT EXISTS idx_accounts_discord_id         ON purepixz_accounts(discord_id);
CREATE INDEX IF NOT EXISTS idx_accounts_country_code       ON purepixz_accounts(country_code);
CREATE INDEX IF NOT EXISTS idx_accounts_status             ON purepixz_accounts(status);
CREATE INDEX IF NOT EXISTS idx_accounts_email_verification_token ON purepixz_accounts(email_verification_token);

-- Bug fix (see migrations/005_case_insensitive_unique.sql): email and
-- minecraft_username above are plain UNIQUE (case-sensitive), but every
-- application lookup compares them COLLATE NOCASE — these two indexes
-- make that uniqueness actually case-insensitive at the database level
-- too, so "User@x.com" and "user@x.com" can't both be registered.
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_email_nocase
  ON purepixz_accounts(email COLLATE NOCASE);
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_minecraft_username_nocase
  ON purepixz_accounts(minecraft_username COLLATE NOCASE)
  WHERE minecraft_username IS NOT NULL;

-- keep updated_at current on every UPDATE (SQLite has no native
-- "ON UPDATE CURRENT_TIMESTAMP"; recursive_triggers defaults to OFF,
-- so the UPDATE below does not re-fire this same trigger)
CREATE TRIGGER IF NOT EXISTS trg_accounts_touch_updated_at
AFTER UPDATE ON purepixz_accounts
FOR EACH ROW
BEGIN
  UPDATE purepixz_accounts SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- ---------------------------------------------------------------------
-- 2. puretiers_ranks   ("puretiers")
--    One row per (account, kit) — not a kit list on the account row.
--    Full standard PvP tier system incl. mid-tiers, plus Unranked and
--    two optional lifecycle states (Retired, Tested).
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS puretiers_ranks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id TEXT NOT NULL REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  kit_slug   TEXT NOT NULL,                             -- e.g. 'sword', 'crystal', 'axe', 'uhc', 'smp'
  tier       TEXT NOT NULL DEFAULT 'Unranked' CHECK (tier IN (
               'HT1','MT1','LT1',
               'HT2','MT2','LT2',
               'HT3','MT3','LT3',
               'HT4','MT4','LT4',
               'HT5','MT5','LT5',
               'Unranked','Retired','Tested'
             )),
  -- points are derived purely from tier, never set by hand, so the
  -- leaderboard can never drift out of sync with the tier column
  points     INTEGER NOT NULL GENERATED ALWAYS AS (
               CASE tier
                 WHEN 'HT1' THEN 110 WHEN 'MT1' THEN 100 WHEN 'LT1' THEN 90
                 WHEN 'HT2' THEN 80  WHEN 'MT2' THEN 70  WHEN 'LT2' THEN 60
                 WHEN 'HT3' THEN 50  WHEN 'MT3' THEN 40  WHEN 'LT3' THEN 30
                 WHEN 'HT4' THEN 20  WHEN 'MT4' THEN 15  WHEN 'LT4' THEN 10
                 WHEN 'HT5' THEN 7   WHEN 'MT5' THEN 4   WHEN 'LT5' THEN 2
                 ELSE 0
               END
             ) STORED,
  tested_by  TEXT,                                      -- optional: Discord tester/bot log
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(account_id, kit_slug)
);

CREATE INDEX IF NOT EXISTS idx_ranks_account_id ON puretiers_ranks(account_id);
CREATE INDEX IF NOT EXISTS idx_ranks_kit_slug    ON puretiers_ranks(kit_slug);
CREATE INDEX IF NOT EXISTS idx_ranks_tier        ON puretiers_ranks(tier);
CREATE INDEX IF NOT EXISTS idx_ranks_points      ON puretiers_ranks(points DESC);

CREATE TRIGGER IF NOT EXISTS trg_ranks_touch_updated_at
AFTER UPDATE ON puretiers_ranks
FOR EACH ROW
BEGIN
  UPDATE puretiers_ranks SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- ---------------------------------------------------------------------
-- 3. purepixz_cosmetics   ("cosmetics")
--    Prepared ahead of the real cosmetics feature. owned/equipped are
--    stored as JSON so new cosmetic slots don't require a migration.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS purepixz_cosmetics (
  account_id         TEXT PRIMARY KEY REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  owned_cosmetics     TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(owned_cosmetics)),    -- JSON array of cosmetic ids
  equipped_cosmetics  TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(equipped_cosmetics)), -- JSON object: slot -> cosmetic id
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER IF NOT EXISTS trg_cosmetics_touch_updated_at
AFTER UPDATE ON purepixz_cosmetics
FOR EACH ROW
BEGIN
  UPDATE purepixz_cosmetics SET updated_at = CURRENT_TIMESTAMP WHERE account_id = NEW.account_id;
END;

-- optional reference/catalog table so cosmetic ids aren't magic strings
CREATE TABLE IF NOT EXISTS cosmetic_catalog (
  id       TEXT PRIMARY KEY,          -- slug, e.g. 'cape_verified'
  name     TEXT NOT NULL,
  category TEXT NOT NULL,             -- e.g. 'cape', 'hat', 'particle', 'tag', 'effect'
  rarity   TEXT NOT NULL DEFAULT 'common' CHECK (rarity IN ('common','rare','epic','legendary'))
);

-- ---------------------------------------------------------------------
-- 4. purepixz_admins   ("overall")
--    Admin roles are PurePixz-wide — they apply across every product
--    (PureTiers today, Cosmetics and future products later), not just
--    this one. One row per admin account.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS purepixz_admins (
  account_id TEXT PRIMARY KEY REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  role       TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('owner', 'admin', 'moderator')),
  granted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 5. puretiers_testers   ("puretiers")
--    One row per (account, kit) — a tester is authorized to test a
--    specific kit, not the whole site, so this mirrors puretiers_ranks'
--    one-row-per-kit shape rather than a single on/off flag per account.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS puretiers_testers (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id TEXT NOT NULL REFERENCES purepixz_accounts(id) ON DELETE CASCADE,
  kit_slug   TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT 'tester' CHECK (role IN ('head_tester', 'tester')),
  granted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (account_id, kit_slug)
);

CREATE INDEX IF NOT EXISTS idx_testers_account_id ON puretiers_testers(account_id);
CREATE INDEX IF NOT EXISTS idx_testers_kit_slug    ON puretiers_testers(kit_slug);

-- ---------------------------------------------------------------------
-- 6. puretiers_issue_reports
--    Bug reports submitted from the /issues page (and, indirectly, from
--    the "Report an issue" button in the Minecraft mod's settings
--    screen, which just opens that page in the player's browser).
--    account_id is nullable — an anonymous visitor can still report a
--    bug, with reporter_name as a free-text "who should we contact"
--    fallback instead of a real account link.
-- ---------------------------------------------------------------------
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

-- ---------------------------------------------------------------------
-- Optional view: a user's full profile in one row-set (LEFT JOINs so a
-- user with no ranks/cosmetics yet still appears).
-- ---------------------------------------------------------------------
CREATE VIEW IF NOT EXISTS purepixz_profile_view AS
SELECT
  a.id                AS account_id,
  a.email,
  a.display_name,
  a.minecraft_username,
  a.minecraft_uuid,
  a.discord_id,
  a.country_code,
  a.created_at        AS account_created_at,
  r.kit_slug,
  r.tier,
  r.points,
  r.tested_by,
  c.owned_cosmetics,
  c.equipped_cosmetics
FROM purepixz_accounts a
LEFT JOIN puretiers_ranks    r ON r.account_id = a.id
LEFT JOIN purepixz_cosmetics c ON c.account_id = a.id;

-- =====================================================================
-- Seed data — the real PurePixz team accounts (no fictional demo
-- players/ranks — a fresh install starts with an empty tier list, same
-- as the live database after migrations/002_admins_testers.sql).
--
-- The password_hash values below are PLACEHOLDER (redacted) scrypt hashes (format:
-- scrypt:<salt-hex>:<hash-hex>, matching lib/password.ts) for temporary
-- passwords — change these after first login (there's no "change
-- password" UI yet, so for now that means a manual
-- UPDATE ... SET password_hash = ... with a new hash computed the same way):
--   MrHaomis  / email admin1@example.invalid     / temp password: REDACTED-TEMP-PASSWORD-1
--   ItsLucaMC / email admin2@example.invalid / temp password: REDACTED-TEMP-PASSWORD-2
-- =====================================================================

INSERT INTO purepixz_accounts (id, email, password_hash, display_name, minecraft_username, country_code) VALUES
  ('a1a11111-1111-4111-8111-111111111111', 'admin1@example.invalid',      'scrypt:REDACTED-SALT-1:REDACTED-HASH-1', 'MrHaomis',  'MrHaomis',  'DE'),
  ('b1b11111-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'admin2@example.invalid',  'scrypt:REDACTED-SALT-2:REDACTED-HASH-2', 'ItsLucaMC', 'ItsLucaMC', NULL);

INSERT INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics) VALUES
  ('a1a11111-1111-4111-8111-111111111111', '[]', '{}'),
  ('b1b11111-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '[]', '{}');

-- Admins (PurePixz-wide)
INSERT INTO purepixz_admins (account_id, role) VALUES
  ('a1a11111-1111-4111-8111-111111111111', 'owner'),
  ('b1b11111-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'admin');

-- Testers — ItsLucaMC is a tester for these 9 kits
INSERT INTO puretiers_testers (account_id, kit_slug, role)
SELECT 'b1b11111-aaaa-4aaa-8aaa-aaaaaaaaaaaa', kit_slug, 'tester'
FROM (
  SELECT 'only-sword' AS kit_slug UNION ALL
  SELECT 'uhc' UNION ALL
  SELECT 'crystal' UNION ALL
  SELECT 'axe' UNION ALL
  SELECT 'diamond-crystal' UNION ALL
  SELECT 'creeper' UNION ALL
  SELECT 'netherite-pot' UNION ALL
  SELECT 'diamond-pot' UNION ALL
  SELECT 'spear-mace'
);

-- example cosmetic catalog
INSERT INTO cosmetic_catalog (id, name, category, rarity) VALUES
  ('cape_verified',          'Verified Cape',        'cape',    'rare'),
  ('tag_top1',               '#1 Tier Tag',           'tag',     'legendary'),
  ('particle_emerald_trail', 'Emerald Trail',         'particle','epic'),
  ('hat_crown_gold',         'Golden Crown',          'hat',     'legendary'),
  ('death_effect_firework',  'Firework Death Effect', 'effect',  'rare');
