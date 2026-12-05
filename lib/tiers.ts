/**
 * Tier definitions, matching the CHECK-constrained `tier` column of the
 * live `puretiers_ranks` table (see schema.sql) exactly — both the set of
 * valid codes and the point values are kept in lock-step with that
 * table's generated `points` column, so a score computed here (test mode)
 * and a score read back from Turso (live mode) never disagree.
 *
 * Ordered best-first: within each numbered tier (1 = best bracket, 5 =
 * worst), High Tier > Mid Tier > Low Tier.
 *
 * Text colors carry a light-mode shade (the unprefixed one — darker, for
 * contrast on a light/white badge background) and a `dark:` override
 * (the original, lighter shade this site used before light mode
 * existed). The background tint and border stay the same in both
 * themes — a light accent-colored tint reads fine on either background,
 * only the TEXT needed two different shades to stay readable.
 */
export interface TierDefinition {
  code: string;
  label: string;
  points: number;
  /** Tailwind classes for the badge background + text + border. */
  className: string;
}

export const TIERS: TierDefinition[] = [
  { code: 'HT1', label: 'High Tier 1', points: 110, className: 'bg-amber-400/20 text-amber-700 dark:text-amber-200 border-amber-400/50' },
  { code: 'MT1', label: 'Mid Tier 1', points: 100, className: 'bg-amber-400/14 text-amber-700 dark:text-amber-200 border-amber-400/35' },
  { code: 'LT1', label: 'Low Tier 1', points: 90, className: 'bg-amber-400/8 text-amber-700/90 dark:text-amber-200/90 border-amber-400/20' },

  { code: 'HT2', label: 'High Tier 2', points: 80, className: 'bg-emerald-400/20 text-emerald-700 dark:text-emerald-200 border-emerald-400/50' },
  { code: 'MT2', label: 'Mid Tier 2', points: 70, className: 'bg-emerald-400/14 text-emerald-700 dark:text-emerald-200 border-emerald-400/35' },
  { code: 'LT2', label: 'Low Tier 2', points: 60, className: 'bg-emerald-400/8 text-emerald-700/90 dark:text-emerald-200/90 border-emerald-400/20' },

  { code: 'HT3', label: 'High Tier 3', points: 50, className: 'bg-sky-400/20 text-sky-700 dark:text-sky-200 border-sky-400/50' },
  { code: 'MT3', label: 'Mid Tier 3', points: 40, className: 'bg-sky-400/14 text-sky-700 dark:text-sky-200 border-sky-400/35' },
  { code: 'LT3', label: 'Low Tier 3', points: 30, className: 'bg-sky-400/8 text-sky-700/90 dark:text-sky-200/90 border-sky-400/20' },

  { code: 'HT4', label: 'High Tier 4', points: 20, className: 'bg-violet-400/20 text-violet-700 dark:text-violet-200 border-violet-400/50' },
  { code: 'MT4', label: 'Mid Tier 4', points: 15, className: 'bg-violet-400/14 text-violet-700 dark:text-violet-200 border-violet-400/35' },
  { code: 'LT4', label: 'Low Tier 4', points: 10, className: 'bg-violet-400/8 text-violet-700/90 dark:text-violet-200/90 border-violet-400/20' },

  { code: 'HT5', label: 'High Tier 5', points: 7, className: 'bg-zinc-400/20 text-zinc-700 dark:text-zinc-200 border-zinc-400/50' },
  { code: 'MT5', label: 'Mid Tier 5', points: 4, className: 'bg-zinc-400/14 text-zinc-700 dark:text-zinc-300 border-zinc-400/35' },
  { code: 'LT5', label: 'Low Tier 5', points: 2, className: 'bg-zinc-400/8 text-zinc-700/90 dark:text-zinc-300/90 border-zinc-400/20' },
];

/** Lifecycle statuses a `puretiers_ranks` row can hold instead of a real
 *  tier. These are never counted towards a score and never shown in
 *  rankings — see `RANKED_TIER_CODES` / `isRankedTier` below. */
export const STATUS_CODES = ['Unranked', 'Retired', 'Tested'] as const;

const STATUS_STYLES: Record<string, TierDefinition> = {
  Unranked: { code: 'Unranked', label: 'Unranked', points: 0, className: 'border-dashed bg-fg/5 text-fg/40 border-fg/15' },
  Retired: { code: 'Retired', label: 'Retired', points: 0, className: 'bg-fg/5 text-fg/35 border-fg/10' },
  Tested: { code: 'Tested', label: 'Tested — pending', points: 0, className: 'bg-blue-400/10 text-blue-700 dark:text-blue-300 border-blue-400/25' },
};

const TIER_MAP: Record<string, TierDefinition> = Object.fromEntries(TIERS.map((t) => [t.code, t]));

/** Every tier code that represents an actual placement (excludes the
 *  Unranked/Retired/Tested lifecycle statuses). This is exactly the set
 *  of rows that count towards a score and appear in rankings. */
export const RANKED_TIER_CODES: string[] = TIERS.map((t) => t.code);

export function isRankedTier(code: string): boolean {
  return Object.prototype.hasOwnProperty.call(TIER_MAP, code);
}

export function getTier(code: string): TierDefinition {
  return (
    TIER_MAP[code] ?? STATUS_STYLES[code] ?? { code, label: code, points: 0, className: 'bg-fg/10 text-fg/70 border-fg/20' }
  );
}

export function pointsForTier(code: string): number {
  return TIER_MAP[code]?.points ?? 0;
}

export function tierRankIndex(code: string): number {
  const idx = TIERS.findIndex((t) => t.code === code);
  return idx === -1 ? TIERS.length : idx;
}
