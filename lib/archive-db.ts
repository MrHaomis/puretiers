import { createClient, type Client } from '@libsql/client/web';

/**
 * A SECOND, completely separate Turso database used only to hold
 * deactivated accounts' data in cold storage — outside every normal
 * read/write path of the website and the Discord bot. Nothing in the
 * app ever queries it automatically. The only way data in here is ever
 * touched again is an admin manually running
 * scripts/restore-deactivated-account.mjs.
 *
 * Needs two env vars in .env.local (see .env.local.example for the
 * full setup walkthrough — creating the database itself, applying
 * schema-deactivated.sql, getting the URL/token):
 *   TURSO_DEACTIVATED_DATABASE_URL=
 *   TURSO_DEACTIVATED_WRITE_TOKEN=
 *
 * If these aren't set, isArchiveConfigured() returns false and
 * deactivateAccount() in lib/db.ts falls back to just flipping the
 * status flag (the old behavior) instead of also moving data out —
 * deactivation itself never breaks just because this second database
 * hasn't been set up yet.
 */

let _client: Client | null = null;

export function isArchiveConfigured(): boolean {
  return Boolean(process.env.TURSO_DEACTIVATED_DATABASE_URL && process.env.TURSO_DEACTIVATED_WRITE_TOKEN);
}

function getArchiveClient(): Client {
  if (!isArchiveConfigured()) {
    throw new Error('Archive database is not configured (TURSO_DEACTIVATED_DATABASE_URL / TURSO_DEACTIVATED_WRITE_TOKEN missing).');
  }
  if (!_client) {
    _client = createClient({
      url: process.env.TURSO_DEACTIVATED_DATABASE_URL!,
      authToken: process.env.TURSO_DEACTIVATED_WRITE_TOKEN!,
    });
  }
  return _client;
}

export interface ArchivedAccountInput {
  accountId: string;
  email: string;
  accountJson: string;
  ranksJson: string;
  testersJson: string;
  adminsJson: string;
  cosmeticsJson: string;
}

/**
 * Writes one archive row — called once, from deactivateAccount() in
 * lib/db.ts, right before that account's data is deleted from the live
 * tables. Callers must check isArchiveConfigured() first.
 *
 * ON CONFLICT(account_id) DO UPDATE instead of a plain INSERT: bug fix —
 * account_id is the table's PRIMARY KEY, so if deactivateAccount()'s
 * later execWriteBatch (the live-table deletes + status flip) ever fails
 * after this write already succeeded once, the account stays 'active'
 * and a retried deactivation would otherwise hit a primary-key violation
 * here and throw, uncaught, leaving the button stuck with no feedback.
 * Upserting makes a retry simply overwrite the same snapshot instead.
 */
export async function writeArchivedAccount(input: ArchivedAccountInput): Promise<void> {
  const client = getArchiveClient();
  await client.execute({
    sql: `INSERT INTO archived_accounts
            (account_id, email, account_json, ranks_json, testers_json, admins_json, cosmetics_json)
          VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(account_id) DO UPDATE SET
            email = excluded.email,
            account_json = excluded.account_json,
            ranks_json = excluded.ranks_json,
            testers_json = excluded.testers_json,
            admins_json = excluded.admins_json,
            cosmetics_json = excluded.cosmetics_json,
            archived_at = CURRENT_TIMESTAMP`,
    args: [
      input.accountId,
      input.email,
      input.accountJson,
      input.ranksJson,
      input.testersJson,
      input.adminsJson,
      input.cosmeticsJson,
    ],
  });
}
