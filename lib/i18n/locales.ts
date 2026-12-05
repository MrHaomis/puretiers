export const LOCALES = [
  { code: 'en', label: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'pt', label: 'Português (BR)', flag: '🇧🇷', dir: 'ltr' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'zh', label: '中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'ja', label: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
] as const;

export type Locale = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: Locale = 'en';

const LOCALE_CODES: readonly string[] = LOCALES.map((l) => l.code);

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && LOCALE_CODES.includes(value);
}

export function localeDir(locale: Locale): 'ltr' | 'rtl' {
  return LOCALES.find((l) => l.code === locale)?.dir ?? 'ltr';
}

/** Picks the best supported locale from a raw `Accept-Language` header
 *  value, e.g. "fr-FR,fr;q=0.9,en;q=0.8" -> 'fr'. Falls back to
 *  DEFAULT_LOCALE if nothing in the header matches a supported locale. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return DEFAULT_LOCALE;
  const tags = header
    .split(',')
    .map((part) => part.split(';')[0]?.trim().toLowerCase())
    .filter(Boolean) as string[];

  for (const tag of tags) {
    const base = tag.split('-')[0];
    if (isLocale(tag)) return tag;
    if (isLocale(base)) return base;
    // Portuguese and Chinese variants without an exact code match above
    // (pt-PT, zh-TW, zh-HK, ...) still map onto our one pt/zh dictionary
    // rather than falling through to English.
    if (base === 'pt') return 'pt';
    if (base === 'zh') return 'zh';
  }
  return DEFAULT_LOCALE;
}
