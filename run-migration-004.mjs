// One-time helper to apply migrations/004_email_verification.sql against
// the real Turso database, using the SAME .env.local this project
// already has (TURSO_DATABASE_URL + TURSO_WRITE_TOKEN) — no Turso CLI
// needed.
//
// Run from the project root:
//   node run-migration-004.mjs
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

let applied = 0;
let alreadyDone = 0;

async function runAlter(sql) {
  try {
    await client.execute(sql);
    console.log('OK   ', sql);
    applied++;
    return 'applied';
  } catch (err) {
    const msg = String(err?.message ?? err);
    if (/duplicate column name/i.test(msg)) {
      console.log('SKIP  (already applied):', sql);
      alreadyDone++;
      return 'already-done';
    }
    console.error('FAIL ', sql);
    console.error('     ', msg);
    process.exit(1);
  }
}

// SQLite's ALTER TABLE ADD COLUMN forbids a non-constant default
// (CURRENT_TIMESTAMP included), so this column is added with no default
// and existing rows are backfilled in a separate, one-time UPDATE —
// run ONLY when the ADD COLUMN above just actually ran for the first
// time, never on a later re-run of this script (otherwise it would
// wrongly re-stamp a genuinely-still-unverified new signup as verified).
const verifiedAtResult = await runAlter(`ALTER TABLE purepixz_accounts ADD COLUMN email_verified_at DATETIME`);
if (verifiedAtResult === 'applied') {
  const sql = `UPDATE purepixz_accounts SET email_verified_at = CURRENT_TIMESTAMP WHERE email_verified_at IS NULL`;
  await client.execute(sql);
  console.log('OK   ', sql, '(backfilled existing rows as already-verified)');
  applied++;
} else {
  console.log('SKIP  (backfill only runs right after adding the column for the first time)');
}

await runAlter(`ALTER TABLE purepixz_accounts ADD COLUMN email_verification_token TEXT`);
await runAlter(`ALTER TABLE purepixz_accounts ADD COLUMN email_verification_token_expires_at DATETIME`);
await runAlter(`CREATE INDEX IF NOT EXISTS idx_accounts_email_verification_token ON purepixz_accounts(email_verification_token)`);

console.log(`\nDone. ${applied} statement(s) applied, ${alreadyDone} already in place.`);
process.exit(0);
