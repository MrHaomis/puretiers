// One-time helper to apply migrations/003_account_status.sql against the
// real Turso database, using the SAME .env.local this project already
// has (TURSO_DATABASE_URL + TURSO_WRITE_TOKEN) — no Turso CLI needed.
//
// Run from the project root:
//   node run-migration-003.mjs
//
// Safe to run twice: if it already applied, Turso will say "duplicate
// column name" for each ALTER TABLE line, which this script treats as
// "already done" rather than a real failure.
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
  `ALTER TABLE purepixz_accounts ADD COLUMN status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'deactivated'))`,
  `ALTER TABLE purepixz_accounts ADD COLUMN deletion_token TEXT`,
  `ALTER TABLE purepixz_accounts ADD COLUMN deletion_token_expires_at DATETIME`,
  `CREATE INDEX IF NOT EXISTS idx_accounts_status ON purepixz_accounts(status)`,
];

let applied = 0;
let alreadyDone = 0;

for (const sql of statements) {
  try {
    await client.execute(sql);
    console.log('OK   ', sql);
    applied++;
  } catch (err) {
    const msg = String(err?.message ?? err);
    if (/duplicate column name/i.test(msg)) {
      console.log('SKIP  (already applied):', sql);
      alreadyDone++;
    } else {
      console.error('FAIL ', sql);
      console.error('     ', msg);
      process.exit(1);
    }
  }
}

console.log(`\nDone. ${applied} statement(s) applied, ${alreadyDone} already in place.`);
process.exit(0);
