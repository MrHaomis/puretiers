// One-time helper to apply migrations/006_issue_reports.sql against the
// real Turso database, using the SAME .env.local this project already
// has (TURSO_DATABASE_URL + TURSO_WRITE_TOKEN) — no Turso CLI needed.
//
// Run from the project root:
//   node run-migration-006.mjs
//
// Safe to run more than once: this migration only CREATEs a new table
// (IF NOT EXISTS) and indexes, so a second run just confirms everything
// is already there instead of erroring.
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
  `CREATE TABLE IF NOT EXISTS puretiers_issue_reports (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id    TEXT REFERENCES purepixz_accounts(id) ON DELETE SET NULL,
    reporter_name TEXT,
    title         TEXT NOT NULL,
    description   TEXT NOT NULL,
    status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'wont_fix')),
    created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS idx_issue_reports_status ON puretiers_issue_reports(status)`,
  `CREATE INDEX IF NOT EXISTS idx_issue_reports_created_at ON puretiers_issue_reports(created_at DESC)`,
];

let applied = 0;
for (const sql of statements) {
  await client.execute(sql);
  console.log('OK   ', sql.trim().split('\n')[0], '...');
  applied++;
}

console.log(`\nDone. ${applied} statement(s) applied (CREATE ... IF NOT EXISTS, so safe even if already there).`);
process.exit(0);
