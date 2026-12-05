'use client';

import { useEffect, useState } from 'react';
import { useI18n } from './i18n/I18nProvider';

export const COOKIE_CONSENT_COOKIE = 'pt_cookie_consent';
const COOKIE_CONSENT_EVENT = 'pt:open-cookie-settings';

type Categories = {
  essential: true; // always on, not stored as a real "choice"
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
};

type StoredConsent = Categories & { ts: number };

function readConsentCookie(): StoredConsent | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_CONSENT_COOKIE}=([^;]*)`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}

function writeConsentCookie(value: StoredConsent) {
  document.cookie = `${COOKIE_CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; path=/; max-age=15552000; SameSite=Lax`;
}

/** Any other code on the site (an analytics snippet, if one's ever
 *  added) can check `window.ptCookieConsent` to see what's currently
 *  allowed, without needing to parse the cookie itself. Kept in sync
 *  below on every load/save. */
declare global {
  interface Window {
    ptCookieConsent?: Categories;
  }
}

/** Opens the settings panel again from anywhere (e.g. the Footer's
 *  "Cookie Settings" link), without the two needing a shared parent
 *  component — Footer just dispatches this event and CookieConsent
 *  (mounted once, in the root layout) listens for it. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
}

export default function CookieConsent() {
  const { t } = useI18n();
  // null = "not decided yet" (nothing rendered, avoids any SSR/hydration
  // flash) — only becomes true/false once mounted and the cookie's been
  // checked.
  const [visible, setVisible] = useState<boolean | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readConsentCookie();
    if (existing) {
      window.ptCookieConsent = existing;
      setFunctional(existing.functional);
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }
    setVisible(!existing);

    function onOpen() {
      const current = readConsentCookie();
      if (current) {
        setFunctional(current.functional);
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setExpanded(true);
      setVisible(true);
    }
    window.addEventListener(COOKIE_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onOpen);
  }, []);

  function save(value: Categories) {
    const stored: StoredConsent = { ...value, ts: Date.now() };
    writeConsentCookie(stored);
    window.ptCookieConsent = stored;
    setVisible(false);
    setExpanded(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="glass-card w-full max-w-[560px] border-fg/10 bg-panel p-6 shadow-2xl sm:p-7">
        <h2 className="text-lg font-black uppercase tracking-tight">{t('cookie.title')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-fg/60">{t('cookie.description')}</p>

        {expanded && (
          <div className="mt-5 flex flex-col gap-3">
            <CategoryRow
              label={t('cookie.essential')}
              desc={t('cookie.essentialDesc')}
              checked
              disabled
              badge={t('cookie.alwaysOn')}
            />
            <CategoryRow
              label={t('cookie.functional')}
              desc={t('cookie.functionalDesc')}
              checked={functional}
              onChange={setFunctional}
            />
            <CategoryRow
              label={t('cookie.analytics')}
              desc={t('cookie.analyticsDesc')}
              checked={analytics}
              onChange={setAnalytics}
            />
            <CategoryRow
              label={t('cookie.marketing')}
              desc={t('cookie.marketingDesc')}
              checked={marketing}
              onChange={setMarketing}
            />
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => save({ essential: true, functional: true, analytics: true, marketing: true })}
            className="btn-primary flex-1 px-5 py-2.5 text-sm"
          >
            {t('cookie.acceptAll')}
          </button>
          <button
            type="button"
            onClick={() => save({ essential: true, functional: false, analytics: false, marketing: false })}
            className="btn-outline flex-1 px-5 py-2.5 text-sm"
          >
            {t('cookie.rejectAll')}
          </button>
          {expanded ? (
            <button
              type="button"
              onClick={() => save({ essential: true, functional, analytics, marketing })}
              className="flex-1 rounded-full border border-fg/15 px-5 py-2.5 text-sm font-semibold text-fg/70 transition-colors hover:text-fg"
            >
              {t('cookie.savePreferences')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="flex-1 rounded-full border border-fg/15 px-5 py-2.5 text-sm font-semibold text-fg/70 transition-colors hover:text-fg"
            >
              {t('cookie.customize')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryRow({
  label,
  desc,
  checked,
  disabled,
  badge,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  badge?: string;
  onChange?: (value: boolean) => void;
}) {
  return (
    <label className={`flex items-start gap-3 rounded-xl border border-fg/10 bg-fg/[0.03] p-3.5 ${disabled ? '' : 'cursor-pointer'}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
      />
      <span className="flex-1">
        <span className="flex items-center gap-2 text-sm font-bold">
          {label}
          {badge && (
            <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent">
              {badge}
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-fg/50">{desc}</span>
      </span>
    </label>
  );
}
