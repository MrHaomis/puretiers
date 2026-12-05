'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useI18n } from '@/components/i18n/I18nProvider';

/**
 * Catches any error thrown while rendering a page (most commonly: a
 * Turso/libSQL query that failed even after execRead()'s one retry in
 * lib/db.ts — a real network hiccup, not just a stale connection) and
 * shows this instead of the site either crashing to a blank page or (in
 * dev) the raw error overlay. Navbar/Footer/the ambient glow stay mounted
 * underneath — this only replaces the page content, since the error
 * happened below the root layout, not inside it (see global-error.tsx for
 * the rarer case where the layout itself is what failed — that one stays
 * English/dark-only on purpose, since it can't rely on the layout's own
 * i18n/theme providers still being mounted).
 *
 * "Try again" re-runs the render without a full page reload — enough to
 * recover from a one-off blip, which is the overwhelming majority of
 * these (the database call just needed a second attempt).
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useI18n();

  useEffect(() => {
    console.error('PureTiers page error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('error.oops')}</p>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">{t('error.somethingWrong')}</h1>
      <p className="mt-4 max-w-md text-fg/60">{t('error.pageErrorDesc')}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={() => reset()} className="btn-primary">
          {t('error.tryAgain')}
        </button>
        <Link href="/" className="btn-outline">
          {t('error.backToHome')}
        </Link>
      </div>
    </div>
  );
}
