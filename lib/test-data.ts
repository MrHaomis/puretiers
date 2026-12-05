import { pointsForTier } from './tiers';

/**
 * Built-in sample dataset used whenever the app is running in test mode
 * (see lib/db.ts). Modeled loosely on the spread of a real PvP tier-list
 * community: a handful of top players ranked across almost every kit, a
 * larger middle tier ranked in a handful of kits each, and several players
 * who only ever got ranked in one or two kits — the last group exists
 * specifically to exercise the "dynamic top-2 centering" on the homepage
 * and the "hide kits a player isn't ranked in" rule on the profile page.
 *
 * All usernames below are fictional and not meant to represent any real
 * person or real streamer.
 */

export interface RawPlayer {
  username: string;
  uuid: string;
  countryCode: string;
  /** kitSlug -> tier code, e.g. { 'only-sword': 'HT1' } */
  tiers: Record<string, string>;
}

// A handful of deterministic placeholder UUIDs (Steve/Alex-style) so avatar
// URLs always resolve to *something* via mc-heads.net, even for made-up names.
function fakeUuid(seed: number): string {
  const hex = seed.toString(16).padStart(8, '0');
  return `${hex}-0000-4000-8000-${hex}0000`;
}

const RAW_PLAYERS: Omit<RawPlayer, 'uuid'>[] = [
  {
    username: 'VoidRipper',
    countryCode: 'DE',
    tiers: {
      'only-sword': 'HT1', uhc: 'HT1', 'diamond-pot': 'HT1', 'netherite-pot': 'HT1',
      axe: 'LT1', crystal: 'HT1', 'diamond-crystal': 'HT1', smp: 'LT1',
      mace: 'HT1', 'diamond-smp': 'LT1', 'spear-mace': 'HT1', 'spear-elytra': 'LT1',
      creeper: 'LT1', 'hero-kit': 'HT1',
    },
  },
  {
    username: 'ScarletTempest',
    countryCode: 'US',
    tiers: {
      'only-sword': 'LT1', uhc: 'HT1', 'diamond-pot': 'LT1', 'netherite-pot': 'HT1',
      axe: 'HT1', crystal: 'LT1', smp: 'HT1',
      mace: 'LT1', 'diamond-smp': 'HT1', 'spear-mace': 'LT2', 'spear-elytra': 'HT1',
      creeper: 'HT1', 'hero-kit': 'LT1',
    },
  },
  {
    username: 'ObsidianKing',
    countryCode: 'GB',
    tiers: {
      'only-sword': 'HT1', uhc: 'LT1', 'diamond-pot': 'HT1', 'netherite-pot': 'LT1',
      axe: 'LT1', crystal: 'HT1', smp: 'LT1', mace: 'HT1',
      'diamond-smp': 'LT2', 'spear-elytra': 'HT2', creeper: 'LT1',
    },
  },
  {
    username: 'NovaStrike',
    countryCode: 'PL',
    tiers: {
      'only-sword': 'LT1', uhc: 'LT1', 'diamond-pot': 'HT2', axe: 'HT1',
      crystal: 'LT2', smp: 'HT1', mace: 'LT1',
      'spear-mace': 'HT2', creeper: 'HT1',
    },
  },
  {
    username: 'FrostByte',
    countryCode: 'SE',
    tiers: {
      'only-sword': 'HT2', uhc: 'HT2', 'netherite-pot': 'HT1', axe: 'LT2',
      crystal: 'HT1', smp: 'LT2', mace: 'HT2', 'diamond-smp': 'HT1',
      'spear-elytra': 'LT2',
    },
  },
  {
    username: 'CrimsonFang',
    countryCode: 'BR',
    tiers: {
      'only-sword': 'LT2', 'diamond-pot': 'LT1', 'netherite-pot': 'HT2', axe: 'HT2',
      crystal: 'LT1', 'diamond-crystal': 'LT2', mace: 'LT2', 'spear-mace': 'LT1',
      creeper: 'HT2',
    },
  },
  {
    username: 'ZenithPvP',
    countryCode: 'FR',
    tiers: {
      uhc: 'LT1', 'diamond-pot': 'HT2', axe: 'LT1', crystal: 'HT2',
      smp: 'HT2', mace: 'HT1', 'diamond-smp': 'LT2', 'spear-elytra': 'HT2',
    },
  },
  {
    username: 'AetherSpark',
    countryCode: 'NL',
    tiers: {
      'only-sword': 'HT2', 'netherite-pot': 'LT2', axe: 'HT2',
      smp: 'LT1', 'spear-mace': 'HT2', creeper: 'LT2',
    },
  },
  {
    username: 'StormCaller',
    countryCode: 'RU',
    tiers: {
      'only-sword': 'LT1', uhc: 'HT2', 'diamond-pot': 'LT2', crystal: 'LT2',
      mace: 'HT2', 'diamond-smp': 'HT2', 'spear-elytra': 'LT1',
    },
  },
  {
    username: 'IronVow',
    countryCode: 'CA',
    tiers: {
      'netherite-pot': 'LT1', axe: 'HT3', smp: 'HT1', mace: 'LT2',
      creeper: 'HT1',
    },
  },
  {
    username: 'QuartzEdge',
    countryCode: 'AU',
    tiers: {
      'only-sword': 'HT3', 'diamond-pot': 'HT2',
      'spear-mace': 'LT1', creeper: 'LT2',
    },
  },
  {
    username: 'DuskRaider',
    countryCode: 'ES',
    tiers: {
      uhc: 'HT3', axe: 'LT2', smp: 'HT2', 'diamond-smp': 'LT1',
    },
  },
  {
    username: 'LunarAsh',
    countryCode: 'IT',
    tiers: {
      'diamond-pot': 'HT3', crystal: 'HT2', mace: 'HT2', 'spear-elytra': 'HT3',
    },
  },
  {
    username: 'ThornSpike',
    countryCode: 'TR',
    tiers: {
      'only-sword': 'LT2', 'netherite-pot': 'HT3', creeper: 'HT2',
    },
  },
  {
    username: 'SilverFang',
    countryCode: 'NO',
    tiers: {
      axe: 'HT3', smp: 'LT2', 'spear-mace': 'HT3',
    },
  },
  {
    username: 'CrypticBlade',
    countryCode: 'FI',
    tiers: {
      'only-sword': 'HT3', mace: 'LT3', 'diamond-smp': 'HT3',
    },
  },
  {
    username: 'ZephyrPvP',
    countryCode: 'DK',
    tiers: {
      uhc: 'LT3', crystal: 'HT3',
    },
  },
  {
    username: 'RavenclawX',
    countryCode: 'AT',
    tiers: {
      'diamond-pot': 'LT3', 'spear-elytra': 'HT3',
    },
  },
  {
    username: 'TidalWave',
    countryCode: 'CH',
    tiers: {
      'netherite-pot': 'HT4', smp: 'HT3',
    },
  },
  {
    username: 'MysticBolt',
    countryCode: 'BE',
    tiers: {
      axe: 'LT3', creeper: 'LT3',
    },
  },
  {
    username: 'GraniteFist',
    countryCode: 'PT',
    tiers: {
      'spear-mace': 'LT3',
    },
  },
  {
    username: 'EchoStrife',
    countryCode: 'IE',
    tiers: {
      mace: 'HT3',
    },
  },
  {
    username: 'PhantomRush',
    countryCode: 'CZ',
    tiers: {
      'only-sword': 'LT4',
    },
  },
  {
    username: 'BlitzHawk',
    countryCode: 'HU',
    tiers: {
      crystal: 'HT4',
    },
  },
  {
    username: 'AzureDrift',
    countryCode: 'RO',
    tiers: {
      'hero-kit': 'HT4',
    },
  },
  {
    username: 'GoldenTalon',
    countryCode: 'GR',
    tiers: {
      'diamond-smp': 'LT4',
    },
  },
  {
    username: 'WraithPvP',
    countryCode: 'UA',
    tiers: {
      'spear-elytra': 'HT4',
    },
  },
  {
    username: 'CobaltSting',
    countryCode: 'JP',
    tiers: {
      uhc: 'HT4',
    },
  },
  {
    username: 'PyreKnight',
    countryCode: 'KR',
    tiers: {
      smp: 'LT5',
    },
  },
  {
    username: 'VeilbreakeR',
    countryCode: 'MX',
    tiers: {
      'diamond-pot': 'HT5',
    },
  },
  {
    username: 'HexaBlade',
    countryCode: 'AR',
    tiers: {
      axe: 'LT5',
    },
  },
  {
    username: 'NeonSlash',
    countryCode: 'ZA',
    tiers: {
      'netherite-pot': 'HT5',
    },
  },
  {
    username: 'EmberWolf',
    countryCode: 'US',
    tiers: {
      'only-sword': 'HT2', crystal: 'LT1', 'spear-mace': 'HT1',
    },
  },
  {
    username: 'GlacierX',
    countryCode: 'DE',
    tiers: {
      axe: 'HT1', mace: 'HT3', smp: 'LT2',
    },
  },
  {
    username: 'NightHawkPvP',
    countryCode: 'GB',
    tiers: {
      'diamond-pot': 'HT1', 'spear-elytra': 'LT1', creeper: 'HT3',
    },
  },
];

export interface TestPlayer {
  id: string;
  username: string;
  uuid: string;
  countryCode: string;
  overallPoints: number;
  tiers: { kitSlug: string; tier: string; points: number; updatedAt: string }[];
}

const NOW = new Date().toISOString();

export const TEST_PLAYERS: TestPlayer[] = RAW_PLAYERS.map((raw, index) => {
  const tiers = Object.entries(raw.tiers).map(([kitSlug, tier]) => ({
    kitSlug,
    tier,
    points: pointsForTier(tier),
    updatedAt: NOW,
  }));
  const overallPoints = tiers.reduce((sum, t) => sum + t.points, 0);
  return {
    // test-mode ids are just fixed strings — in live mode this is a real
    // UUID from purepixz_accounts.id
    id: `test-${index + 1}`,
    username: raw.username,
    uuid: fakeUuid(index + 1),
    countryCode: raw.countryCode,
    overallPoints,
    tiers,
  };
}).sort((a, b) => b.overallPoints - a.overallPoints);
