'use client';

import { useEffect, useState } from 'react';
import { THEME_COOKIE } from '@/lib/theme-constants';

/**
 * Sun/moon icon button for the Navbar. Deliberately has NO context/
 * provider of its own — the single source of truth is the `dark` class
 * on <html>, set synchronously server-side (app/layout.tsx reads the
 * cookie) and by the no-flash inline script for the first-ever visit.
 * This component just reads that class on mount and toggles it (+ the
 * cookie + a localStorage mirror) on click.
 */
export default function ThemeToggle({ toLightLabel, toDarkLabel }: { toLightLabel: string; toDarkLabel: string }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.cookie = `${THEME_COOKIE}=${next ? 'dark' : 'light'}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem(THEME_COOKIE, next ? 'dark' : 'light');
    } catch {
      // Private browsing / storage blocked — the cookie above still works.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={isDark ? toLightLabel : toDarkLabel}
      className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-fg/10 bg-fg/[0.03] text-fg/60 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/35 hover:text-fg/85"
    >
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
