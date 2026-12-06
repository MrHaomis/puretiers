import { createClient, type Client, type InValue } from '@libsql/client/web';
import { TEST_PLAYERS } from './test-data';
import type { PlayerWithTier, PlayerWithTiers, RankedRow } from './types';
import { aggregateRows, type RawTierRow, type RankingFilter } from './rank';
import { RANKED_TIER_CODES, tierRankIndex } from './tiers';
import { writeArchivedAccount, isArchiveConfigured } from './archive-db';

/** Picks only the named columns off each row into a plain object, so the
 *  result is guaranteed JSON.stringify-safe (a raw libSQL row is a
 *  hybrid array/object and shouldn't be serialized directly). Used only
 *  by deactivateAccount() below, to build the snapshot archived into
 *  the second database. */
function toPlainRows(rows: Record<string, unknown>[], columns: string[]): Record<string, unknown>[] {
  return rows.map((row) => {
    const plain: Record<string, unknown> = {};
    for (const col of columns) plain[col] = row[col];
    return plain;
  });
}

/**
 * Data access layer.
 *
 * Everything in this file reads through one of two code paths:
 *  - Test mode: pure in-memory reads from lib/test-data.ts. This is the
 *    fallback whenever Turso isn't configured, so the site is still fully
 *    browsable out of the box.
 *  - Turso mode (live): real SQL queries against the shared PurePixz libSQL
 *    database, against the tables in schema.sql — purepixz_accounts,
 *    puretiers_ranks, purepixz_cosmetics.
 *
 * Turso mode uses TWO separate clients, matching the two tokens issued for
 * this database:
 *  - the READ client (TURSO_READ_TOKEN) is used for every public read in
 *    this file — homepage, tier list, search, player profiles — so an
 *    ordinary site visitor's request can never reach a write path.
 *  - the WRITE client (TURSO_WRITE_TOKEN) is used only by createAccount()
 *    and claimPendingAccount(), both only ever called from the protected
 *    /api/auth/register route. /api/auth/login never writes, so it uses
 *    the read client too.
 *
 * Every function below has the same shape and return type in both modes,
 * so nothing in app/ or components/ needs to know (or care) which one is
 * active. Flip modes by editing .env.local — see .env.local.example.
 */

export function isTestMode(): boolean {
  if (process.env.USE_TEST_DATA === 'true') return true;
  if (process.env.USE_TEST_DATA === 'false') return false;
  // No explicit flag set — fall back to test data unless real credentials
  // are present, so the app never crashes on a fresh checkout.
  return !process.env.TURSO_DATABASE_URL || !process.env.TURSO_READ_TOKEN;
}

let _readClient: Client | null = null;
let _writeClient: Client | null = null;

function getReadClient(): Client {
  if (!_readClient) {
    _readClient = createClient({
      url: process.env.TURSO_DATABASE_URL as string,
      authToken: process.env.TURSO_READ_TOKEN as string,
    });
  }
  return _readClient;
}

function getWriteClient(): Client {
  if (!_writeClient) {
    _writeClient = createClient({
      url: process.env.TURSO_DATABASE_URL as string,
      authToken: (process.env.TURSO_WRITE_TOKEN || process.env.TURSO_READ_TOKEN) as string,
    });
  }
  return _writeClient;
}

/**
 * Turso's libSQL HTTP client can end up pointing at a dead connection —
 * e.g. after sitting idle between requests on a serverless/dev-server
 * instance — and client.execute() then throws instead of transparently
 * reconnecting (this is what intermittently broke pages like /testers
 * with an error pointing straight at a `client.execute(...)` call, with
 * no other explanation). Every read in this file goes through execRead()
 * instead of calling client.execute() directly: on failure it throws away
 * the cached client and retries exactly once against a freshly created
 * one, so a stale connection recovers on its own instead of crashing the
 * page. execWrite()/execWriteBatch() do the same for the write client.
 */
/** Turns any thrown value into a short, single-line, no-secrets summary —
 *  name + message + (if present) code/cause — so the REAL reason a Turso
 *  call failed shows up directly in Next.js's in-browser error overlay
 *  (where it's easy to copy) instead of only in the dev-server terminal's
 *  scrollback (where it's easy to lose track of which line is which). */
function describeDbError(err: unknown): string {
  if (err instanceof Error) {
    const code = (err as { code?: unknown }).code;
    const cause = (err as { cause?: unknown }).cause;
    const parts = [`${err.name}: ${err.message}`];
    if (code != null) parts.push(`code=${String(code)}`);
    if (cause != null) parts.push(`cause=${cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause)}`);
    return parts.join(' | ');
  }
  return String(err);
}

async function execRead(sql: string, args: InValue[] = []) {
  const clientUsed = getReadClient();
  try {
    return await clientUsed.execute({ sql, args });
  } catch (err) {
    console.error('[db] Turso read query failed — retrying with a fresh connection:', err);
    // Only discard the cached client if it's still the SAME instance that
    // just failed. Two requests can land on the shared module-level
    // singleton close together (e.g. a navbar link's background prefetch
    // racing the real navigation it's for) — if both see the connection
    // die at once, without this check the second one to reach its catch
    // block would throw away the fresh client the first one already
    // created and successfully retried with, forcing a second needless
    // reconnect right as the first request is trying to use it.
    if (_readClient === clientUsed) {
      _readClient = null;
    }
    try {
      return await getReadClient().execute({ sql, args });
    } catch (retryErr) {
      throw new Error(
        `[db] Turso read failed twice in a row. First: ${describeDbError(err)} — Retry: ${describeDbError(retryErr)}`,
      );
    }
  }
}

async function execWriteBatch(statements: { sql: string; args: InValue[] }[]) {
  const clientUsed = getWriteClient();
  try {
    return await clientUsed.batch(statements, 'write');
  } catch (err) {
    console.error('[db] Turso write batch failed — retrying with a fresh connection:', err);
    if (_writeClient === clientUsed) {
      _writeClient = null;
    }
    try {
      return await getWriteClient().batch(statements, 'write');
    } catch (retryErr) {
      throw new Error(
        `[db] Turso write batch failed twice in a row. First: ${describeDbError(err)} — Retry: ${describeDbError(retryErr)}`,
      );
    }
  }
}

export type { RawTierRow, RankingFilter };

// ---------------------------------------------------------------------------
// RANKED_TIER_CODES (from lib/tiers.ts) are a small, fixed, compile-time
// whitelist of literal strings ('HT1', 'MT1', ... 'LT5') — never user input
// — so inlining them straight into the SQL text below is safe and keeps
// every query below much simpler than threading them through as bound
// parameters on top of the filter's own dynamic conditions.
// ---------------------------------------------------------------------------
function rankedTierSqlList(): string {
  return RANKED_TIER_CODES.map((t) => `'${t}'`).join(',');
}

// ---------------------------------------------------------------------------
// Raw row fetchers (one per data source)
// ---------------------------------------------------------------------------

function getTestRawRows(filter: RankingFilter): RawTierRow[] {
  const search = filter.search?.trim().toLowerCase();
  const rows: RawTierRow[] = [];

  for (const player of TEST_PLAYERS) {
    if (filter.country && player.countryCode !== filter.country) continue;
    if (search && !player.username.toLowerCase().includes(search)) continue;

    for (const t of player.tiers) {
      if (filter.kitSlugs && !filter.kitSlugs.includes(t.kitSlug)) continue;
      rows.push({
        playerId: player.id,
        username: player.username,
        uuid: player.uuid,
        countryCode: player.countryCode,
        overallPoints: player.overallPoints,
        kitSlug: t.kitSlug,
        tier: t.tier,
        points: t.points,
        // Test mode has no purepixz_admins/puretiers_testers data to read from.
        adminRole: null,
        testerKitSlugs: [],
      });
    }
  }
  return rows;
}

async function getTursoRawRows(filter: RankingFilter): Promise<RawTierRow[]> {
  const conditions: string[] = [
    // A ranked row always needs a linked Minecraft account to show an
    // avatar and a /player/[username] route — accounts without one simply
    // can't appear in rankings yet.
    'a.minecraft_username IS NOT NULL',
    `r.tier IN (${rankedTierSqlList()})`,
    // A deactivated account is hidden from every public listing — see
    // deactivateAccount() above — until support manually reactivates it.
    "a.status = 'active'",
  ];
  const args: (string | number)[] = [];

  if (filter.kitSlugs && filter.kitSlugs.length > 0) {
    conditions.push(`r.kit_slug IN (${filter.kitSlugs.map(() => '?').join(',')})`);
    args.push(...filter.kitSlugs);
  }
  if (filter.country) {
    conditions.push('a.country_code = ?');
    args.push(filter.country);
  }
  if (filter.search) {
    conditions.push('a.minecraft_username LIKE ?');
    args.push(`%${filter.search}%`);
  }

  const result = await execRead(
    `
      SELECT
        a.id AS account_id,
        a.minecraft_username,
        a.minecraft_uuid,
        a.country_code,
        (SELECT COALESCE(SUM(r2.points), 0) FROM puretiers_ranks r2
          WHERE r2.account_id = a.id AND r2.tier IN (${rankedTierSqlList()})) AS overall_points,
        (SELECT role FROM purepixz_admins ad WHERE ad.account_id = a.id LIMIT 1) AS admin_role,
        (SELECT GROUP_CONCAT(te.kit_slug) FROM puretiers_testers te WHERE te.account_id = a.id) AS tester_kits,
        r.kit_slug, r.tier, r.points
      FROM puretiers_ranks r
      JOIN purepixz_accounts a ON a.id = r.account_id
      WHERE ${conditions.join(' AND ')}
    `,
    args,
  );

  return result.rows.map((row) => ({
    playerId: String(row.account_id),
    username: String(row.minecraft_username),
    uuid: row.minecraft_uuid == null ? null : String(row.minecraft_uuid),
    countryCode: row.country_code == null ? null : String(row.country_code),
    overallPoints: Number(row.overall_points),
    kitSlug: String(row.kit_slug),
    tier: String(row.tier),
    points: Number(row.points),
    adminRole: row.admin_role == null ? null : String(row.admin_role),
    testerKitSlugs: row.tester_kits == null ? [] : String(row.tester_kits).split(','),
  }));
}

async function getRawRows(filter: RankingFilter): Promise<RawTierRow[]> {
  return isTestMode() ? getTestRawRows(filter) : await getTursoRawRows(filter);
}

// ---------------------------------------------------------------------------
// Public read API
// ---------------------------------------------------------------------------

/** Ranked players for a given filter (a single kit, a subset of kits, or
 *  every kit when `kitSlugs` is null), already sorted best-first. */
export async function getRankedPlayers(filter: RankingFilter): Promise<RankedRow[]> {
  const rows = await getRawRows(filter);
  return aggregateRows(rows);
}

/** Top N players for one kit — used by the homepage hero card. */
export async function getTopPlayersForKit(kitSlug: string, limit = 5): Promise<PlayerWithTier[]> {
  const ranked = await getRankedPlayers({ kitSlugs: [kitSlug] });
  return ranked.slice(0, limit).map((row) => ({
    ...row.player,
    tier: row.tiers[0]?.tier ?? '',
    tierPoints: row.tiers[0]?.points ?? 0,
  }));
}

/** Top N players for every kit at once, keyed by kit slug — one query (or
 *  one in-memory pass) instead of N, used to power the homepage kit
 *  switcher without a round trip per click. */
export async function getTopPlayersForAllKits(
  kitSlugs: string[],
  limit = 5
): Promise<Record<string, PlayerWithTier[]>> {
  const rows = await getRawRows({ kitSlugs });
  const byKit: Record<string, RawTierRow[]> = {};
  for (const row of rows) {
    (byKit[row.kitSlug] ??= []).push(row);
  }

  const result: Record<string, PlayerWithTier[]> = {};
  for (const kitSlug of kitSlugs) {
    const kitRows = (byKit[kitSlug] ?? []).slice().sort((a, b) => b.points - a.points || a.username.localeCompare(b.username));
    result[kitSlug] = kitRows.slice(0, limit).map((row) => ({
      id: row.playerId,
      username: row.username,
      uuid: row.uuid,
      countryCode: row.countryCode,
      overallPoints: row.overallPoints,
      adminRole: row.adminRole,
      testerKitSlugs: row.testerKitSlugs,
      tier: row.tier,
      tierPoints: row.points,
    }));
  }
  return result;
}

/** A placeholder profile for a Minecraft username that has no
 *  purepixz_accounts row at all — never tested, never registered, never
 *  linked via Discord. Rather than a 404, the profile page still shows
 *  this username's real (or, if the name doesn't exist on Mojang either,
 *  default Steve) skin via mc-heads.net — which works from the username
 *  alone, no account required — with every stat at its empty default, so
 *  it reads as "not ranked yet" instead of "nothing found". It's purely
 *  client-facing: nothing is written to the database, so this player
 *  correctly never shows up in any ranking/leaderboard query (those all
 *  require a real puretiers_ranks row). */
function virtualPlayerProfile(username: string): PlayerWithTiers {
  return {
    id: `virtual:${username}`,
    username,
    uuid: null,
    countryCode: null,
    overallPoints: 0,
    rank: null,
    tiers: [],
    adminRole: null,
    testerKitSlugs: [],
    testerRole: null,
  };
}

function getTestPlayerProfile(username: string): PlayerWithTiers {
  const overall = aggregateRows(getTestRawRows({ kitSlugs: null }));
  const match = overall.find((row) => row.player.username.toLowerCase() === username.toLowerCase());
  if (!match) return virtualPlayerProfile(username);
  return {
    ...match.player,
    rank: match.rank,
    tiers: match.tiers.map((t) => ({ kitSlug: t.kitSlug, tier: t.tier, points: t.points, updatedAt: '' })),
    // Test mode has no purepixz_admins/puretiers_testers data to read from.
    adminRole: null,
    testerKitSlugs: [],
    testerRole: null,
  };
}

/** A single player's full profile: every kit they're ranked in (kits
 *  they're NOT ranked in are simply absent from `tiers`), plus their
 *  overall rank. Never returns null — a username with no
 *  purepixz_accounts row at all (never tested/registered/linked) still
 *  gets a profile back, via virtualPlayerProfile() above, so the page can
 *  always show a skin + "not ranked" instead of a dead end. An account
 *  that exists but has no ranked kits yet (e.g. right after registering)
 *  is the ordinary in-between case: a real profile with `tiers: []` and
 *  `rank: null`. */
export async function getPlayerProfile(username: string): Promise<PlayerWithTiers> {
  if (isTestMode()) return getTestPlayerProfile(username);

  const accountResult = await execRead(
    `SELECT id, minecraft_username, minecraft_uuid, country_code, status FROM purepixz_accounts
          WHERE minecraft_username = ? COLLATE NOCASE LIMIT 1`,
    [username],
  );
  const accountRow = accountResult.rows[0];
  // A deactivated account is hidden from public profile pages too — it
  // reads exactly like a username nobody has ever registered yet.
  if (!accountRow || accountRow.status === 'deactivated') return virtualPlayerProfile(username);

  const accountId = String(accountRow.id);

  const tiersResult = await execRead(
    `SELECT kit_slug, tier, points, updated_at FROM puretiers_ranks
          WHERE account_id = ? AND tier IN (${rankedTierSqlList()})`,
    [accountId],
  );

  const tiers = tiersResult.rows
    .map((row) => ({
      kitSlug: String(row.kit_slug),
      tier: String(row.tier),
      points: Number(row.points),
      updatedAt: String(row.updated_at),
    }))
    .sort((a, b) => tierRankIndex(a.tier) - tierRankIndex(b.tier));

  const overallPoints = tiers.reduce((sum, t) => sum + t.points, 0);

  // Rank is only meaningful once the account has at least one real
  // placement. Computed as "1 + how many other accounts score strictly
  // higher" — a lightweight approximation of the full /tierlist ordering
  // (which also tie-breaks by username) good enough for a single profile.
  let rank: number | null = null;
  if (tiers.length > 0) {
    const rankResult = await execRead(
      `
        SELECT COUNT(*) + 1 AS rank FROM (
          SELECT a2.id AS id, SUM(r2.points) AS total
          FROM puretiers_ranks r2
          JOIN purepixz_accounts a2 ON a2.id = r2.account_id
          WHERE r2.tier IN (${rankedTierSqlList()})
          GROUP BY a2.id
          HAVING total > ?
        )
      `,
      [overallPoints],
    );
    rank = Number(rankResult.rows[0]?.rank ?? 1);
  }

  // Admin role, if any — PurePixz-wide, so this shows the same badge no
  // matter which product someone views the profile from.
  const adminResult = await execRead('SELECT role FROM purepixz_admins WHERE account_id = ? LIMIT 1', [accountId]);
  const adminRole = adminResult.rows[0] ? String(adminResult.rows[0].role) : null;

  // Tester kits, if any — PureTiers-specific, one row per kit they're
  // authorized to test. head_tester outranks tester if either is present.
  const testerResult = await execRead(
    'SELECT kit_slug, role FROM puretiers_testers WHERE account_id = ? ORDER BY kit_slug',
    [accountId],
  );
  const testerKitSlugs = testerResult.rows.map((row) => String(row.kit_slug));
  const testerRole = testerResult.rows.some((row) => row.role === 'head_tester')
    ? 'head_tester'
    : testerResult.rows.length > 0
      ? 'tester'
      : null;

  return {
    id: accountId,
    username: String(accountRow.minecraft_username),
    uuid: accountRow.minecraft_uuid == null ? null : String(accountRow.minecraft_uuid),
    countryCode: accountRow.country_code == null ? null : String(accountRow.country_code),
    overallPoints,
    rank,
    tiers,
    adminRole,
    testerKitSlugs,
    testerRole,
  };
}

/** Shape returned by the public /api/public/tiers endpoint — deliberately
 *  slimmer than PlayerWithTiers (no overallPoints/rank/adminRole/testerKitSlugs)
 *  since this is consumed by third parties (currently: the PureTiers
 *  Minecraft mod) and should only ever expose what a profile page already
 *  shows publicly: username, uuid, and ranked tiers per kit. */
export interface PublicPlayerTiers {
  username: string;
  uuid: string | null;
  /** kitSlug -> tier code, ranked tiers only (never Unranked/Retired/Tested). */
  tiers: Record<string, string>;
}

/** Batched version of getPlayerProfile() for the public tier-lookup API.
 *  Usernames that don't match any account (or match a deactivated one) are
 *  simply left out of the result array — callers treat "missing" the same
 *  as "unranked". Read-only (execRead / the read Turso client), same as
 *  getPlayerProfile. Case-insensitive username matching, same as above. */
export async function getPlayersTiersBatch(usernames: string[]): Promise<PublicPlayerTiers[]> {
  if (usernames.length === 0) return [];

  if (isTestMode()) {
    return usernames
      .map((u) => getTestPlayerProfile(u))
      .filter((p) => p.uuid !== null || p.tiers.length > 0)
      .map((p) => ({
        username: p.username,
        uuid: p.uuid,
        tiers: Object.fromEntries(p.tiers.map((t) => [t.kitSlug, t.tier])),
      }));
  }

  const namePlaceholders = usernames.map(() => '?').join(', ');
  const accountsResult = await execRead(
    `SELECT id, minecraft_username, minecraft_uuid, status FROM purepixz_accounts
          WHERE minecraft_username COLLATE NOCASE IN (${namePlaceholders})`,
    usernames,
  );

  const accounts = accountsResult.rows.filter((row) => row.status !== 'deactivated');
  if (accounts.length === 0) return [];

  const accountIds = accounts.map((row) => String(row.id));
  const idPlaceholders = accountIds.map(() => '?').join(', ');
  const tiersResult = await execRead(
    `SELECT account_id, kit_slug, tier FROM puretiers_ranks
          WHERE account_id IN (${idPlaceholders}) AND tier IN (${rankedTierSqlList()})`,
    accountIds,
  );

  const tiersByAccount = new Map<string, Record<string, string>>();
  for (const row of tiersResult.rows) {
    const accountId = String(row.account_id);
    const bucket = tiersByAccount.get(accountId) ?? {};
    bucket[String(row.kit_slug)] = String(row.tier);
    tiersByAccount.set(accountId, bucket);
  }

  return accounts.map((row) => ({
    username: String(row.minecraft_username),
    uuid: row.minecraft_uuid == null ? null : String(row.minecraft_uuid),
    tiers: tiersByAccount.get(String(row.id)) ?? {},
  }));
}


/** Every ranking row, across every kit and every player, completely
 *  unfiltered. Used once by the /tierlist page so all tab/kit/country/search
 *  interactions after that can be re-aggregated instantly on the client
 *  (see lib/rank.ts) instead of round-tripping to the server. Fine for a
 *  dataset this size; swap for paginated queries if the player count grows
 *  much larger. */
export async function getAllRawRows(): Promise<RawTierRow[]> {
  return getRawRows({ kitSlugs: null });
}

/** Distinct country codes present among accounts that have ACTUALLY been
 *  tested/ranked (at least one real puretiers_ranks row, same ranked-tier
 *  + active-status rules as getTursoRawRows above) — for the tier list's
 *  country filter dropdown. Deliberately NOT every country that happens
 *  to have a registered account: someone who signed up but was never
 *  tested shouldn't make their country show up as a filterable option
 *  with nothing behind it. As more countries get real tested players,
 *  more naturally appear here on their own — nothing to maintain. */
export async function getAvailableCountries(): Promise<string[]> {
  if (isTestMode()) {
    const codes = new Set(TEST_PLAYERS.map((p) => p.countryCode).filter(Boolean) as string[]);
    return Array.from(codes).sort();
  }
  const result = await execRead(`
    SELECT DISTINCT a.country_code
    FROM purepixz_accounts a
    JOIN puretiers_ranks r ON r.account_id = a.id
    WHERE a.country_code IS NOT NULL
      AND a.status = 'active'
      AND r.tier IN (${rankedTierSqlList()})
    ORDER BY a.country_code
  `);
  return result.rows.map((row) => String(row.country_code));
}

// ---------------------------------------------------------------------------
// Testers — reads puretiers_testers JOIN purepixz_accounts, grouped by
// account into one row per tester with all of their assigned kit slugs.
// ---------------------------------------------------------------------------

export interface TesterRecord {
  accountId: string;
  username: string;
  countryCode: string | null;
  role: string; // 'head_tester' | 'tester'
  kitSlugs: string[];
}

/** Every tester, grouped by account, with the list of kits they're
 *  authorized to test. Returns [] in test mode — there's no separate
 *  "demo testers" dataset, so the /testers page simply shows an empty
 *  roster until real testers exist in the database. */
export async function getTesters(): Promise<TesterRecord[]> {
  if (isTestMode()) return [];

  const result = await execRead(`
    SELECT a.id AS account_id, a.minecraft_username, a.country_code, t.role, t.kit_slug
    FROM puretiers_testers t
    JOIN purepixz_accounts a ON a.id = t.account_id
    WHERE a.minecraft_username IS NOT NULL AND a.status = 'active'
    ORDER BY a.minecraft_username, t.kit_slug
  `);

  const byAccount = new Map<string, TesterRecord>();
  for (const row of result.rows) {
    const accountId = String(row.account_id);
    let tester = byAccount.get(accountId);
    if (!tester) {
      tester = {
        accountId,
        username: String(row.minecraft_username),
        countryCode: row.country_code == null ? null : String(row.country_code),
        // head_tester outranks tester — if any row for this account is
        // head_tester, show the account as a Head Tester overall.
        role: String(row.role),
        kitSlugs: [],
      };
      byAccount.set(accountId, tester);
    } else if (row.role === 'head_tester') {
      tester.role = 'head_tester';
    }
    tester.kitSlugs.push(String(row.kit_slug));
  }

  return Array.from(byAccount.values());
}

// ---------------------------------------------------------------------------
// Issue reports — written from the /issues page's form (and, indirectly,
// from the Minecraft mod's "Report an issue" button, which just opens
// that page in the player's browser; the mod itself never talks to this
// database directly).
// ---------------------------------------------------------------------------

export interface IssueReportInput {
  /** Set when the reporter is signed in; null for an anonymous report. */
  accountId: string | null;
  /** Free-text "who should we contact" fallback, only used when
   *  accountId is null (an anonymous visitor typed this in themselves —
   *  e.g. a Discord or Minecraft username — it's never verified). */
  reporterName: string | null;
  title: string;
  description: string;
}

export async function createIssueReport(input: IssueReportInput): Promise<void> {
  if (isTestMode()) {
    throw new Error('Issue reports require Turso to be configured — set USE_TEST_DATA=false and fill in the TURSO_* variables in .env.local.');
  }
  await execWriteBatch([
    {
      sql: `INSERT INTO puretiers_issue_reports (account_id, reporter_name, title, description)
            VALUES (?, ?, ?, ?)`,
      args: [input.accountId, input.reporterName, input.title, input.description],
    },
  ]);
}

// ---------------------------------------------------------------------------
// Auth-only helpers — used exclusively by the protected
// /api/auth/register and /api/auth/login route handlers. Never imported
// from a client component or a public page.
// ---------------------------------------------------------------------------

export interface AccountRecord {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  minecraftUsername: string | null;
  status: 'active' | 'deactivated';
  // null = hasn't clicked the verification link emailed at registration
  // yet. Login is blocked while this is null — see
  // app/api/auth/login/route.ts.
  emailVerifiedAt: Date | null;
}

/** True if an account already exists for this email. Read-only — safe to
 *  call with the read client even though it's used during registration. */
export async function isEmailTaken(email: string): Promise<boolean> {
  if (isTestMode()) return false;
  const result = await execRead('SELECT 1 FROM purepixz_accounts WHERE email = ? COLLATE NOCASE LIMIT 1', [email]);
  return result.rows.length > 0;
}

/**
 * Sentinel `password_hash` value used for accounts the Discord bot
 * creates via `/forceauth` (or the ticket "enter Minecraft name" button)
 * BEFORE that person has ever registered on the website — a
 * "reservation" row that holds their Minecraft<->Discord link (plus any
 * rank/admin/tester data already attached to it) so nothing is lost once
 * they do register. verifyPassword() always returns false against this
 * value (it isn't a real scrypt hash — see lib/password.ts), so nobody
 * can log into a pending account before it's claimed.
 *
 * MUST match the identical constant in the Discord bot's src/db.js —
 * both sides need to agree on how to recognize a pending row.
 */
export const PENDING_PASSWORD_HASH = 'DISCORD_PENDING_REGISTRATION';

/** True only if a REAL (already-registered) account already owns this
 *  Minecraft username. A pending Discord-only reservation for the same
 *  username (see PENDING_PASSWORD_HASH) does NOT count as taken —
 *  registering under that name claims it instead, via
 *  getPendingAccountByUsername()/claimPendingAccount() below. */
export async function isMinecraftUsernameTaken(username: string): Promise<boolean> {
  if (isTestMode()) return false;
  const result = await execRead(
    'SELECT 1 FROM purepixz_accounts WHERE minecraft_username = ? COLLATE NOCASE AND password_hash != ? LIMIT 1',
    [username, PENDING_PASSWORD_HASH],
  );
  return result.rows.length > 0;
}

export interface PendingAccount {
  id: string;
  countryCode: string | null;
}

/** Looks up a pending (Discord-only, not-yet-registered) reservation for
 *  this Minecraft username, created earlier via the bot. Read-only, so
 *  this is safe to call from the registration route before any write. */
export async function getPendingAccountByUsername(username: string): Promise<PendingAccount | null> {
  if (isTestMode()) return null;
  const result = await execRead(
    'SELECT id, country_code FROM purepixz_accounts WHERE minecraft_username = ? COLLATE NOCASE AND password_hash = ? LIMIT 1',
    [username, PENDING_PASSWORD_HASH],
  );
  const row = result.rows[0];
  if (!row) return null;
  return { id: String(row.id), countryCode: row.country_code == null ? null : String(row.country_code) };
}

/**
 * Turns a pending Discord-only reservation into a real account: fills in
 * email/password/display name on the SAME row (same `id`), so every
 * rank/admin/tester row already attached to that account_id carries over
 * automatically — nothing needs to be migrated. Also makes sure its
 * purepixz_cosmetics row exists (a pending row created by the bot never
 * has one). The ONLY other function besides createAccount() that uses
 * the write client.
 */
export async function claimPendingAccount(input: {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  countryCode: string | null;
  emailVerificationToken: string;
  emailVerificationTokenExpiresAt: Date;
}): Promise<void> {
  if (isTestMode()) {
    throw new Error('Registration requires Turso to be configured — set USE_TEST_DATA=false and fill in the TURSO_* variables in .env.local.');
  }
  await execWriteBatch([
    {
      // Explicitly resets email_verified_at to NULL even though this is
      // an UPDATE on a row that might already have a (backfilled, pre-
      // migration) verified timestamp — someone is attaching a NEW email
      // address here, so that specific address still needs to be proven
      // before login works.
      sql: `UPDATE purepixz_accounts
            SET email = ?, password_hash = ?, display_name = ?, country_code = COALESCE(country_code, ?),
                email_verified_at = NULL, email_verification_token = ?, email_verification_token_expires_at = ?
            WHERE id = ?`,
      args: [
        input.email,
        input.passwordHash,
        input.displayName,
        input.countryCode,
        input.emailVerificationToken,
        input.emailVerificationTokenExpiresAt.toISOString(),
        input.id,
      ],
    },
    {
      sql: `INSERT OR IGNORE INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics) VALUES (?, '[]', '{}')`,
      args: [input.id],
    },
  ]);
}

/** Looks up an account by email for login — read-only, so this uses the
 *  read client; only registration ever needs the write client. */
export async function getAccountByEmail(email: string): Promise<AccountRecord | null> {
  if (isTestMode()) return null; // no real accounts exist in test mode
  const result = await execRead(
    `SELECT id, email, password_hash, display_name, minecraft_username, status, email_verified_at
          FROM purepixz_accounts WHERE email = ? COLLATE NOCASE LIMIT 1`,
    [email],
  );
  const row = result.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    passwordHash: String(row.password_hash),
    displayName: String(row.display_name),
    minecraftUsername: row.minecraft_username == null ? null : String(row.minecraft_username),
    status: row.status === 'deactivated' ? 'deactivated' : 'active',
    emailVerifiedAt: row.email_verified_at == null ? null : new Date(String(row.email_verified_at)),
  };
}

/** Looks up an account by id — used by the "My Account" settings page to
 *  show the signed-in person their own current email, etc. Read-only. */
export async function getAccountById(accountId: string): Promise<AccountRecord | null> {
  if (isTestMode()) return null;
  const result = await execRead(
    `SELECT id, email, password_hash, display_name, minecraft_username, status, email_verified_at
          FROM purepixz_accounts WHERE id = ? LIMIT 1`,
    [accountId],
  );
  const row = result.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    passwordHash: String(row.password_hash),
    displayName: String(row.display_name),
    minecraftUsername: row.minecraft_username == null ? null : String(row.minecraft_username),
    status: row.status === 'deactivated' ? 'deactivated' : 'active',
    emailVerifiedAt: row.email_verified_at == null ? null : new Date(String(row.email_verified_at)),
  };
}

/** Looked up by /api/auth/verify-email — returns the account whose
 *  current (not-yet-used, not-yet-expired-checked-by-caller)
 *  verification token matches, or null if no row has this token. */
export interface VerificationTokenAccount {
  id: string;
  email: string;
  displayName: string;
  tokenExpiresAt: Date;
}

export async function getAccountByVerificationToken(token: string): Promise<VerificationTokenAccount | null> {
  if (isTestMode()) return null;
  const result = await execRead(
    `SELECT id, email, display_name, email_verification_token_expires_at
       FROM purepixz_accounts WHERE email_verification_token = ? LIMIT 1`,
    [token],
  );
  const row = result.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    displayName: String(row.display_name),
    tokenExpiresAt: new Date(String(row.email_verification_token_expires_at)),
  };
}

/** Marks the account's email verified and clears the token (so the same
 *  link can't be used again). The only place email_verified_at is ever
 *  set to a non-null value for a row that started out NULL. */
export async function verifyAccountEmail(accountId: string): Promise<void> {
  await execWriteBatch([
    {
      sql: `UPDATE purepixz_accounts
            SET email_verified_at = CURRENT_TIMESTAMP, email_verification_token = NULL, email_verification_token_expires_at = NULL
            WHERE id = ?`,
      args: [accountId],
    },
  ]);
}

/** Changes the signed-in account's email. Caller (the account Server
 *  Action) is responsible for re-verifying the current password and
 *  checking isEmailTaken() first — this just writes. */
export async function updateAccountEmail(accountId: string, newEmail: string): Promise<void> {
  await execWriteBatch([{ sql: 'UPDATE purepixz_accounts SET email = ? WHERE id = ?', args: [newEmail, accountId] }]);
}

/** Changes the signed-in account's password hash. Caller is responsible
 *  for re-verifying the current password and hashing the new one first. */
export async function updateAccountPassword(accountId: string, newPasswordHash: string): Promise<void> {
  await execWriteBatch([{ sql: 'UPDATE purepixz_accounts SET password_hash = ? WHERE id = ?', args: [newPasswordHash, accountId] }]);
}

/** Flips an account to 'deactivated': blocks login (see /api/auth/login)
 *  and hides it from every public listing (see getTursoRawRows/getTesters/
 *  getPlayerProfile below). Self-service — the account page calls this
 *  directly. There is deliberately no self-service reverse of this: a
 *  deactivated person is told to contact support, same as a real "account
 *  frozen" state elsewhere — only a direct database/admin action can set
 *  status back to 'active'. */
export async function deactivateAccount(accountId: string): Promise<void> {
  if (!isArchiveConfigured()) {
    // The second ("cold storage") database hasn't been set up yet —
    // deactivation still works, it just stays a status flag on the one
    // database for now, same as before this feature existed. See
    // lib/archive-db.ts / .env.local.example for how to set it up.
    await execWriteBatch([{ sql: "UPDATE purepixz_accounts SET status = 'deactivated' WHERE id = ?", args: [accountId] }]);
    return;
  }

  const [accountResult, ranksResult, testersResult, adminsResult, cosmeticsResult] = await Promise.all([
    execRead(
      `SELECT id, email, password_hash, display_name, minecraft_username, minecraft_uuid, discord_id, country_code, created_at
         FROM purepixz_accounts WHERE id = ? LIMIT 1`,
      [accountId],
    ),
    execRead(`SELECT account_id, kit_slug, tier, tested_by, updated_at FROM puretiers_ranks WHERE account_id = ?`, [accountId]),
    execRead(`SELECT account_id, kit_slug, role, granted_at FROM puretiers_testers WHERE account_id = ?`, [accountId]),
    execRead(`SELECT account_id, role, granted_at FROM purepixz_admins WHERE account_id = ?`, [accountId]),
    execRead(`SELECT account_id, owned_cosmetics, equipped_cosmetics, updated_at FROM purepixz_cosmetics WHERE account_id = ?`, [accountId]),
  ]);

  const accountRow = accountResult.rows[0];
  if (accountRow) {
    // Snapshot everything that makes this account "work" — ranks,
    // tester roles, admin role, cosmetics — into the archive database,
    // BEFORE deleting those same rows from the live tables below. Only
    // a failure here aborts the whole deactivation (the execWriteBatch
    // below never runs), so data is never deleted without first being
    // safely archived.
    await writeArchivedAccount({
      accountId,
      email: String(accountRow.email),
      accountJson: JSON.stringify(
        toPlainRows([accountRow], [
          'id', 'email', 'password_hash', 'display_name', 'minecraft_username',
          'minecraft_uuid', 'discord_id', 'country_code', 'created_at',
        ])[0],
      ),
      ranksJson: JSON.stringify(toPlainRows(ranksResult.rows, ['account_id', 'kit_slug', 'tier', 'tested_by', 'updated_at'])),
      testersJson: JSON.stringify(toPlainRows(testersResult.rows, ['account_id', 'kit_slug', 'role', 'granted_at'])),
      adminsJson: JSON.stringify(toPlainRows(adminsResult.rows, ['account_id', 'role', 'granted_at'])),
      cosmeticsJson: JSON.stringify(
        toPlainRows(cosmeticsResult.rows, ['account_id', 'owned_cosmetics', 'equipped_cosmetics', 'updated_at']),
      ),
    });
  }

  // The purepixz_accounts row itself is kept (so email/password still
  // resolve to a friendly "deactivated, contact support" message on
  // login instead of "no such account") — everything else that makes
  // the account actually DO anything on the site is removed from the
  // live tables, since it now lives only in the archive database until
  // an admin restores it (scripts/restore-deactivated-account.mjs).
  await execWriteBatch([
    { sql: `DELETE FROM puretiers_ranks WHERE account_id = ?`, args: [accountId] },
    { sql: `DELETE FROM puretiers_testers WHERE account_id = ?`, args: [accountId] },
    { sql: `DELETE FROM purepixz_admins WHERE account_id = ?`, args: [accountId] },
    { sql: `DELETE FROM purepixz_cosmetics WHERE account_id = ?`, args: [accountId] },
    { sql: "UPDATE purepixz_accounts SET status = 'deactivated' WHERE id = ?", args: [accountId] },
  ]);
}

/** Stores a fresh one-time deletion token + expiry (see lib/email.ts's
 *  sendAccountDeletionEmail) — called when someone clicks "Delete
 *  account". Overwrites any previous unused token, so only the MOST
 *  recently requested link is ever valid. */
export async function setAccountDeletionToken(accountId: string, token: string, expiresAt: Date): Promise<void> {
  await execWriteBatch([
    {
      sql: 'UPDATE purepixz_accounts SET deletion_token = ?, deletion_token_expires_at = ? WHERE id = ?',
      args: [token, expiresAt.toISOString(), accountId],
    },
  ]);
}

export interface DeletionTokenAccount {
  id: string;
  email: string;
  displayName: string;
  tokenExpiresAt: Date;
}

/** Looks up the account a deletion-confirmation token belongs to — null if
 *  the token doesn't match any account (already used, or never existed).
 *  Does NOT check expiry itself; the caller compares `tokenExpiresAt`
 *  against `new Date()` so "expired" and "invalid" can show different
 *  messages on the confirmation page. */
export async function getAccountByDeletionToken(token: string): Promise<DeletionTokenAccount | null> {
  if (isTestMode()) return null;
  const result = await execRead(
    'SELECT id, email, display_name, deletion_token_expires_at FROM purepixz_accounts WHERE deletion_token = ? LIMIT 1',
    [token],
  );
  const row = result.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    displayName: String(row.display_name),
    tokenExpiresAt: new Date(String(row.deletion_token_expires_at)),
  };
}

/** Permanently deletes an account and every row anywhere in the database
 *  that belongs to it — ranks, tester grants, admin role, cosmetics, and
 *  the Discord bot's own peak-tier/history/cooldown rows. Deletes each
 *  child table explicitly (rather than relying only on the schema's
 *  `ON DELETE CASCADE`) so this is correct even if foreign-key
 *  enforcement is ever off for a given connection. Irreversible — only
 *  ever called from the deletion-confirmation page, after the emailed
 *  token has been validated there. */
export async function deleteAccountPermanently(accountId: string): Promise<void> {
  await execWriteBatch([
    { sql: 'DELETE FROM puretiers_ranks WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM puretiers_testers WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM purepixz_admins WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM purepixz_cosmetics WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM puretiers_peak_tiers WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM puretiers_test_history WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM puretiers_cooldowns WHERE account_id = ?', args: [accountId] },
    { sql: 'DELETE FROM purepixz_accounts WHERE id = ?', args: [accountId] },
  ]);
}

/** Creates a new purepixz_accounts row plus its matching empty
 *  purepixz_cosmetics row, in one batch. The ONLY function in this file
 *  that uses the write client — called only from /api/auth/register. */
export async function createAccount(input: {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  minecraftUsername: string | null;
  countryCode: string | null;
  emailVerificationToken: string;
  emailVerificationTokenExpiresAt: Date;
}): Promise<void> {
  if (isTestMode()) {
    throw new Error('Registration requires Turso to be configured — set USE_TEST_DATA=false and fill in the TURSO_* variables in .env.local.');
  }
  await execWriteBatch([
    {
      // email_verified_at is explicitly NULL here — the column's own
      // DEFAULT CURRENT_TIMESTAMP only exists to backfill rows that
      // already existed before migrations/004_email_verification.sql;
      // every brand-new registration must still verify.
      sql: `INSERT INTO purepixz_accounts
              (id, email, password_hash, display_name, minecraft_username, country_code,
               email_verified_at, email_verification_token, email_verification_token_expires_at)
            VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
      args: [
        input.id,
        input.email,
        input.passwordHash,
        input.displayName,
        input.minecraftUsername,
        input.countryCode,
        input.emailVerificationToken,
        input.emailVerificationTokenExpiresAt.toISOString(),
      ],
    },
    {
      sql: `INSERT INTO purepixz_cosmetics (account_id, owned_cosmetics, equipped_cosmetics) VALUES (?, '[]', '{}')`,
      args: [input.id],
    },
  ]);
}
