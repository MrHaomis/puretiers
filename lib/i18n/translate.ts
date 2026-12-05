import type { Locale } from './locales';
import en, { type DictKey } from './locales/en';
import de from './locales/de';
import es from './locales/es';
import fr from './locales/fr';
import pt from './locales/pt';
import ru from './locales/ru';
import zh from './locales/zh';
import ja from './locales/ja';
import ar from './locales/ar';
import hi from './locales/hi';
import tr from './locales/tr';
import it from './locales/it';

const dictionaries: Record<Locale, Record<DictKey, string>> = { en, de, es, fr, pt, ru, zh, ja, ar, hi, tr, it };

export type { DictKey };

/**
 * The one pure translation function — safe to call from server
 * components, Server Actions, and client components alike, since it's
 * just plain object lookups with no React/browser dependency. Missing
 * keys in a non-English locale fall back to English rather than showing
 * the raw key, so a freshly-added string never looks broken while its
 * other 11 translations catch up.
 */
export function translate(locale: Locale, key: DictKey, vars?: Record<string, string | number>): string {
  const template = dictionaries[locale]?.[key] ?? dictionaries.en[key] ?? key;
  if (!vars) return template;
  return Object.entries(vars).reduce((acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)), template);
}

/** Bound convenience helper: `const t = makeT(locale); t('nav.home')`. */
export function makeT(locale: Locale) {
  return (key: DictKey, vars?: Record<string, string | number>) => translate(locale, key, vars);
}
