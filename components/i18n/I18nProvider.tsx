'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { LOCALES, localeDir, type Locale } from '@/lib/i18n/locales';
import { translate, type DictKey } from '@/lib/i18n/translate';
import { LOCALE_COOKIE } from '@/lib/i18n/constants';

type I18nContextValue = {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
  setLocale: (locale: Locale) => void;
  locales: typeof LOCALES;
};

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Wraps the whole app (see app/layout.tsx). `initialLocale` comes from
 * the server (getLocale() reading the cookie / Accept-Language), so the
 * very first client render already matches the server-rendered HTML —
 * no hydration mismatch, no flash of the wrong language.
 *
 * Switching language writes the same cookie the server reads
 * (LOCALE_COOKIE) and calls router.refresh(), which re-runs every server
 * component (pages using getLocale()/getServerT()) with the new cookie
 * value while this client-side state updates in the same tick — so both
 * halves of the app change language together, without a full page
 * reload.
 */
export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: localeDir(locale),
      t: (key, vars) => translate(locale, key, vars),
      setLocale: (next: Locale) => {
        if (next === locale) return;
        setLocaleState(next);
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
        try {
          localStorage.setItem(LOCALE_COOKIE, next);
        } catch {
          // Private browsing / storage blocked — the cookie above is
          // enough on its own, this is just a convenience mirror.
        }
        document.documentElement.lang = next;
        document.documentElement.dir = localeDir(next);
        router.refresh();
      },
      locales: LOCALES,
    }),
    [locale, router]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n() must be used inside <I18nProvider>.');
  return ctx;
}
