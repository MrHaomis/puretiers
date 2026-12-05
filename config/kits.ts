/**
 * Central kit configuration.
 *
 * Add, remove or rename kits here — every page on the site (homepage kit
 * selector, /tierlist kit tabs + multi-kit filter, player profile badges)
 * reads from this single list, so nothing else needs to change.
 *
 * Icon URLs are generated automatically from ICON_BASE_URL + the item's
 * texture filename, e.g.:
 *   https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/26.3/assets/minecraft/textures/item/mace.png
 */

// The one place the Minecraft asset base URL is configured. Pinned to
// 26.3 (Minecraft's "Mounts of Mayhem" release, which switched to a
// year.release version scheme) instead of the older 1.21.11 tag,
// specifically because that's the version that added the Spear item
// (see the 'spear-mace' kit below) — every texture filename already
// used elsewhere in this file still exists under this newer tag too.
export const ICON_BASE_URL =
  'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/26.3/assets/minecraft/textures/item/';

export function iconUrl(itemFileName: string): string {
  return `${ICON_BASE_URL}${itemFileName}`;
}

export interface KitDefinition {
  /** URL-safe identifier used in routes, query params and the database (kit_slug). */
  slug: string;
  /** Display name shown in the UI. */
  name: string;
  /** Minecraft item texture filename (without base URL) used as this kit's
   *  icon. Optional when `iconUrl` below is set instead. */
  item?: string;
  /** Exception path: a full, ready-to-use image URL for this kit's icon,
   *  used as-is instead of being built from ICON_BASE_URL + `item` above.
   *  Only needed for an icon that isn't a vanilla Minecraft item texture
   *  (or isn't in the pinned minecraft-assets tag) — e.g. Bed PVP uses a
   *  bed render from a different source instead of the generated path. */
  iconUrl?: string;
}

export const KITS: KitDefinition[] = [
  { slug: 'only-sword', name: 'Only Sword', item: 'diamond_sword.png' },
  { slug: 'uhc', name: 'UHC', item: 'golden_apple.png' },
  { slug: 'diamond-pot', name: 'Diamond Pot', item: 'splash_potion.png' },
  { slug: 'netherite-pot', name: 'Netherite Pot', item: 'lingering_potion.png' },
  { slug: 'axe', name: 'Axe', item: 'diamond_axe.png' },
  { slug: 'crystal', name: 'Crystal', item: 'end_crystal.png' },
  { slug: 'diamond-crystal', name: 'Diamond Crystal', item: 'diamond_chestplate.png' },
  { slug: 'smp', name: 'SMP', item: 'iron_sword.png' },
  { slug: 'mace', name: 'Mace', item: 'mace.png' },
  { slug: 'diamond-smp', name: 'Diamond SMP', item: 'diamond_pickaxe.png' },
  { slug: 'spear-mace', name: 'Spear Mace', item: 'diamond_spear.png' },
  { slug: 'spear-elytra', name: 'Spear Elytra', item: 'elytra.png' },
  { slug: 'creeper', name: 'Creeper', item: 'creeper_spawn_egg.png' },
  { slug: 'hero-kit', name: 'Hero Kit', item: 'totem_of_undying.png' },
  { slug: 'bed-pvp', name: 'Bed PVP', iconUrl: 'https://ccvaults.com/assets/20.%20Blocks/11.%20Beds/Red_Bed.png' },
  { slug: 'speed', name: 'Speed', iconUrl: 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.21.11/assets/minecraft/textures/mob_effect/speed.png' },
];

export const KIT_ICON_URLS: Record<string, string> = Object.fromEntries(
  KITS.map((kit) => [kit.slug, kit.iconUrl ?? iconUrl(kit.item ?? '')])
);

export function getKitBySlug(slug: string): KitDefinition | undefined {
  return KITS.find((kit) => kit.slug === slug);
}

export const ALL_KIT_SLUG = 'all';
