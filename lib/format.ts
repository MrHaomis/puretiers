import type { Locale } from './i18n/locales';
import { translate, type DictKey } from './i18n/translate';

const ROLE_KEYS: Record<string, DictKey> = {
  owner: 'role.owner',
  admin: 'role.admin',
  head_tester: 'role.headTester',
  tester: 'role.tester',
};

/** 'head_tester' -> 'Head Tester' (or its translation), 'owner' ->
 *  'Owner', etc. Shared by any page that displays a
 *  purepixz_admins.role or puretiers_testers.role value. Roles are a
 *  small, fixed set (owner/admin/head_tester/tester) so they're
 *  translated via the normal dictionaries; anything unrecognized still
 *  falls back to the old generic "Title Case the snake_case" behavior
 *  so a role added directly in the database without a matching
 *  translation key never breaks. */
export function formatRole(role: string, locale: Locale = 'en'): string {
  const key = ROLE_KEYS[role];
  if (key) return translate(locale, key);
  return role
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
