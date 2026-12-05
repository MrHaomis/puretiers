import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, isLocale, localeFromAcceptLanguage, type Locale } from './locales';
import { makeT } from './translate';
import { LOCALE_COOKIE } from './constants';

export { LOCALE_COOKIE };

/**
 * Server-side locale resolution, used by every server component/page so
 * server-rendered text matches what the client will show — no
 * flash-of-wrong-language on first paint.
 *
 * Priority: explicit cookie (the user picked a language before, or the
 * client-side LanguageSwitcher just set one) > the browser's own
 * Accept-Language header (first visit, nothing saved yet) > English.
 */
export function getLocale(): Locale {
  const cookieValue = cookies().get(LOCALE_COOKIE)?.value;
  if (isLocale(cookieValue)) return cookieValue;
  return localeFromAcceptLanguage(headers().get('accept-language'));
}

/** `const t = getServerT(); t('nav.home')` — for use directly inside an
 *  async server component/page, without importing both getLocale() and
 *  translate() everywhere. */
export function getServerT() {
  return makeT(getLocale());
}

export { DEFAULT_LOCALE };
export type { Locale };
