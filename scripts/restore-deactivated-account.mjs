// Restores a deactivated account's data from the second ("archive")
// Turso database back into the main site database.
//
// This is the ONLY way a deactivated account ever comes back — never
// automatically, never from the website, never from the Discord bot.
// An admin runs this by hand after someone contacts support asking to
// be reactivated.
//
// Usage (from the project root):
//   node scripts/restore-deactivated-account.mjs <account-id-or-email>
//
// Needs both databases' credentials in .env.local:
//   TURSO_DATABASE_URL / TURSO_WRITE_TOKEN               (the main database)
//   TURSO_DEACTIVATED_DATABASE_URL / TURSO_DEACTIVATED_WRITE_TOKEN  (the archive)
import { createClient } from '@libsql/client';
import fs from 'node:fs';

const envText = fs.readFileSync('.env.local', 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}

const lookup = process.argv[2];
if (!lookup) {
  console.error('Usage: node scripts/restore-deactivated-account.mjs <account-id-or-email>');
  process.exit(1);
}

if (!env.TURSO_DATABASE_URL || !env.TURSO_WRITE_TOKEN) {
  console.error('TURSO_DATABASE_URL / TURSO_WRITE_TOKEN missing from .env.local — nothing to do.');
  process.exit(1);
}
if (!env.TURSO_DEACTIVATED_DATABASE_URL || !env.TURSO_DEACTIVATED_WRITE_TOKEN) {
  console.error('TURSO_DEACTIVATED_DATABASE_URL / TURSO_DEACTIVATED_WRITE_TOKEN missing from .env.local — see .env.local.example for how to set up the archive database.');
  process.exit(1);
}

const mainDb = createClient({ url: env.TURSO_DATABASE_URL, authToken: env.TURSO_WRITE_TOKEN });
const archiveDb = createClient({ url: env.TURSO_DEACTIVATED_DATABASE_URL, authToken: env.TURSO_DEACTIVATED_WRITE_TOKEN });

const found = await archiveDb.execute({
  sql: `SELECT * FROM archived_accounts WHERE account_id = ? OR email = ? COLLATE NOCASE LIMIT 1`,
  args: [lookup, lookup],
});
const row = found.rows[0];
if (!row) {
  console.error(`No archived account found for "${lookup}". List what's archived with:\n  turso db shell puretiers-deactivated "SELECT account_id, email, archived_at FROM archived_accounts"`);
  process.exit(1);
}

const accountId = String(row.account_id);
const email = String(row.email);
const ranks = JSON.parse(String(row.ranks_json || '[]'));
const testers = JSON.parse(String(row.testers_json || '[]'));
const admins = JSON.parse(String(row.admins_json || '[]'));
const cosmetics = JSON.parse(String(row.cosmetics_json || '[]'));

console.log(`Restoring account ${accountId} (${email})`);
console.log(`  ${ranks.length} rank row(s), ${testers.length} tester row(s), ${admins.length} admin row(s), ${cosmetics.length} cosmetics row(s)`);

try {
  for (const r of ranks) {
    await mainDb.execute({
      sql: `INSERT INTO puretiers_ranks (account_id, kit_slug, tier, tested_by, updated_at) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(account_id, kit_slug) DO UPDATE SET tier = excluded.tier, tested_by = excluded.tested_by, updated_at = excluded.updated_at`,
      args: [r.account_id, r.kit_slug, r.tier, r.tested_by ?? null, r.updated_at],
    });
  }
  for (const t of testers) {
    await mainDb.execute({
      sql: `INSERT INTO puretiers_testers (account_id, kit_slug, role, granted_at) VALUES (?, ?, ?, ?)
            ON CONFLICT(account_id, kit_slug) DO UPDATE SET role = excluded.role, granted_at = excluded.granted_at`,
      args: [t.account_id, t.kit_slug, t.role, t.granted_at],
    });
  }
  for (const a of admins) {
    await mainDb.execute({
      sql: `INSERT INTO purepixz_admins (account_id, role, granted_at) VALUES (?, ?, ?)
            ON CONFLICT(account_id) DO UPDATE SET role = excluded.role, granted_at = excluded.granted_at`,
      args: [a.account_id, a.role, a.granted_at],
    });
  }
  for (const c of cosmetics) {
    await mainDb.execute({
      sql: `INSERT INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics, updated_at) VALUES (?, ?, ?, ?)
            ON CONFLICT(account_id) DO UPDATE SET owned_cosmetics = excluded.owned_cosmetics, equipped_cosmetics = excluded.equipped_cosmetics, updated_at = excluded.updated_at`,
      args: [c.account_id, c.owned_cosmetics, c.equipped_cosmetics, c.updated_at],
    });
  }

  await mainDb.execute({
    sql: `UPDATE purepixz_accounts SET status = 'active' WHERE id = ?`,
    args: [accountId],
  });

  // Only removed from the archive once everything above succeeded.
  await archiveDb.execute({ sql: `DELETE FROM archived_accounts WHERE account_id = ?`, args: [accountId] });

  console.log(`\nDone — ${email} is active again.`);
  process.exit(0);
} catch (err) {
  console.error('\nFAILED while restoring — the archive row was NOT deleted, so nothing was lost. Fix the issue below and run this again:');
  console.error(err);
  process.exit(1);
}
