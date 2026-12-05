// One-time helper to apply migrations/005_case_insensitive_unique.sql
// against the real Turso database, using the SAME .env.local this
// project already has (TURSO_DATABASE_URL + TURSO_WRITE_TOKEN) — no
// Turso CLI needed.
//
// Run from the project root:
//   node run-migration-005.mjs
//
// Safe to run more than once — CREATE UNIQUE INDEX IF NOT EXISTS is a
// no-op once applied. If it fails with a UNIQUE constraint error, that
// means two existing accounts already differ only by email/username
// casing (e.g. "User@x.com" vs "user@x.com") — the error names which
// index failed; resolve those specific rows by hand (merge or rename
// one of them), then re-run this script.
import { createClient } from '@libsql/client';
import fs from 'node:fs';

const envText = fs.readFileSync('.env.local', 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}

if (!env.TURSO_DATABASE_URL || !(env.TURSO_WRITE_TOKEN || env.TURSO_READ_TOKEN)) {
  console.error('TURSO_DATABASE_URL / TURSO_WRITE_TOKEN missing from .env.local — nothing to do.');
  process.exit(1);
}

const client = createClient({
  url: env.TURSO_DATABASE_URL,
  authToken: env.TURSO_WRITE_TOKEN || env.TURSO_READ_TOKEN,
});

const statements = [
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_email_nocase
     ON purepixz_accounts(email COLLATE NOCASE)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_minecraft_username_nocase
     ON purepixz_accounts(minecraft_username COLLATE NOCASE)
     WHERE minecraft_username IS NOT NULL`,
];

for (const sql of statements) {
  try {
    await client.execute(sql);
    console.log('OK   ', sql.replace(/\s+/g, ' ').trim());
  } catch (err) {
    console.error('FAIL ', sql.replace(/\s+/g, ' ').trim());
    console.error('     ', String(err?.message ?? err));
    console.error('\nThis almost always means two existing rows already differ only by');
    console.error('casing in email or minecraft_username. Find and fix them, e.g.:');
    console.error("  SELECT email, COUNT(*) FROM purepixz_accounts GROUP BY email COLLATE NOCASE HAVING COUNT(*) > 1;");
    process.exit(1);
  }
}

console.log('\nDone — email and minecraft_username are now enforced case-insensitively.');
process.exit(0);
