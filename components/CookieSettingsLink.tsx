'use client';

import { openCookieSettings } from './CookieConsent';

/** Tiny client island just for the Footer's "Cookie Settings" link —
 *  the Footer itself stays a server component, so only this one
 *  interactive bit needs 'use client'. */
export default function CookieSettingsLink({ label }: { label: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className="underline-offset-2 hover:text-fg/60 hover:underline">
      {label}
    </button>
  );
}
