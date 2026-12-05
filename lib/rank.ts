/**
 * Pure ranking logic, shared between the server-only data access layer
 * (lib/db.ts, which may use @libsql/client) and client components that need
 * to re-aggregate an already-fetched row set locally (the /tierlist page,
 * so tab/kit/country/search changes are instant with no round trip).
 *
 * Nothing in this file touches the network or Node-only APIs, so it is
 * safe to import from both server and client code.
 */
import type { Player, RankedRow } from './types';
import { tierRankIndex } from './tiers';

/** One row per (player, kit they're ranked in). The common shape both data
 *  sources (test data / Turso) normalize into before aggregation. */
export interface RawTierRow {
  playerId: string;
  username: string;
  uuid: string | null;
  countryCode: string | null;
  overallPoints: number;
  kitSlug: string;
  tier: string;
  points: number;
  adminRole: string | null;
  testerKitSlugs: string[];
}

export interface RankingFilter {
  /** Specific kit slugs to sum points over. `null` means "every kit" (overall). */
  kitSlugs: string[] | null;
  country?: string | null;
  search?: string | null;
}

/** Groups raw rows by player, sums their points into a score, and ranks them
 *  best-first. Used identically whether the rows came from the test dataset
 *  or from Turso, and whether they're being aggregated on the server or
 *  re-aggregated client-side after a filter change. */
export function aggregateRows(rows: RawTierRow[]): RankedRow[] {
  const byPlayer = new Map<string, RankedRow & { player: Player }>();

  for (const row of rows) {
    let entry = byPlayer.get(row.playerId);
    if (!entry) {
      entry = {
        rank: 0,
        player: {
          id: row.playerId,
          username: row.username,
          uuid: row.uuid,
          countryCode: row.countryCode,
          overallPoints: row.overallPoints,
          adminRole: row.adminRole,
          testerKitSlugs: row.testerKitSlugs,
        },
        tiers: [],
        score: 0,
      };
      byPlayer.set(row.playerId, entry);
    }
    entry.tiers.push({ kitSlug: row.kitSlug, tier: row.tier, points: row.points });
    entry.score += row.points;
  }

  const list = Array.from(byPlayer.values());
  list.sort((a, b) => b.score - a.score || a.player.username.localeCompare(b.player.username));
  list.forEach((entry, i) => {
    entry.rank = i + 1;
    entry.tiers.sort((a, b) => tierRankIndex(a.tier) - tierRankIndex(b.tier));
  });
  return list;
}

/** Client-side equivalent of the server's filter clauses — applied to an
 *  already-fetched full row set instead of a SQL/in-memory query, so the
 *  /tierlist page can re-filter instantly as the user types or toggles
 *  kits/country. */
export function filterRawRows(rows: RawTierRow[], filter: RankingFilter): RawTierRow[] {
  const search = filter.search?.trim().toLowerCase();
  return rows.filter((row) => {
    if (filter.kitSlugs && !filter.kitSlugs.includes(row.kitSlug)) return false;
    if (filter.country && row.countryCode !== filter.country) return false;
    if (search && !row.username.toLowerCase().includes(search)) return false;
    return true;
  });
}
