export interface Player {
  /** purepixz_accounts.id — a UUID v4 string, not a numeric auto-increment id. */
  id: string;
  username: string;
  uuid: string | null;
  countryCode: string | null;
  overallPoints: number;
  /** 'owner' | 'admin' | 'moderator' from purepixz_admins, or null. Carried
   *  on every ranking row (tier list, leaderboard previews) so the Admin
   *  badge shows up wherever a player's name appears, not just on their
   *  own profile page. */
  adminRole: string | null;
  /** Kit slugs this account is an authorized tester for (puretiers_testers),
   *  empty if none. Carried on every ranking row for the same reason — a
   *  "Tester" badge (plus which kits) next to the name wherever it shows up. */
  testerKitSlugs: string[];
}

export interface PlayerTier {
  id: number;
  playerId: string;
  kitSlug: string;
  tier: string;
  points: number;
  updatedAt: string;
}

/** A player plus the single tier they hold in one specific kit. */
export interface PlayerWithTier extends Player {
  tier: string;
  tierPoints: number;
}

/** A player plus every kit they are ranked in (used on the profile page). */
export interface PlayerWithTiers extends Player {
  tiers: Pick<PlayerTier, 'kitSlug' | 'tier' | 'points' | 'updatedAt'>[];
  /** null when the account has no ranked placements yet (e.g. a brand-new registration). */
  rank: number | null;
  /** 'owner' | 'admin' | 'moderator' from purepixz_admins, or null if this account
   *  isn't an admin. Assigned only via direct database access — there is no
   *  self-service way to become an admin from the registration/profile UI. */
  adminRole: string | null;
  /** Kit slugs this account is an authorized tester for (puretiers_testers),
   *  empty if none. Same as adminRole: assigned only via the database. */
  testerKitSlugs: string[];
  /** 'head_tester' | 'tester' — only meaningful when testerKitSlugs is non-empty. */
  testerRole: string | null;
}

export interface RankedRow {
  rank: number;
  player: Player;
  /** Tiers counted towards this row's displayed score (all tiers for a single-kit view, or the selected subset on "All"). */
  tiers: Pick<PlayerTier, 'kitSlug' | 'tier' | 'points'>[];
  score: number;
}
