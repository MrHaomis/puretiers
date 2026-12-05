'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from './I18nProvider';

/** Small flag+code button in the Navbar that opens a dropdown of all 11
 *  supported languages. Visually matches the existing nav icon buttons
 *  (rounded-full border, same hover glow) rather than introducing a new
 *  control style. */
export default function LanguageSwitcher() {
  const { locale, locales, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = locales.find((l) => l.code === locale) ?? locales[0];

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title={t('lang.switchLanguage')}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-[38px] items-center gap-1.5 rounded-full border border-fg/10 bg-fg/[0.03] px-3 text-xs font-semibold uppercase tracking-wide text-fg/60 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/35 hover:text-fg/85"
      >
        <span className="text-sm leading-none">{current.flag}</span>
        <span>{current.code}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute end-0 top-[calc(100%+10px)] z-50 max-h-[320px] w-48 overflow-y-auto rounded-2xl border border-fg/10 bg-panel shadow-2xl shadow-black/50"
        >
          {locales.map((l) => (
            <button
              key={l.code}
              type="button"
              role="menuitem"
              onClick={() => {
                setLocale(l.code);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 hover:bg-fg/[0.06] ${
                l.code === locale ? 'text-accent' : 'text-fg/80'
              }`}
            >
              <span className="text-base leading-none">{l.flag}</span>
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
