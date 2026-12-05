'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import PlayerAvatar from './PlayerAvatar';
import { useI18n } from './i18n/I18nProvider';

/**
 * The avatar+name button in the Navbar, for signed-in users. Clicking it
 * opens a small dropdown with "Profile", "Account Settings" and "Logout" —
 * instead of those being separate buttons next to the name.
 *
 * `logoutAction` is the `logout` Server Action from lib/auth-actions.ts,
 * passed down from the (server-rendered) Navbar — Server Actions can be
 * passed into a Client Component as a prop like this, and the <form> below
 * still submits with no client-side fetch/JS needed for the actual logout.
 */
export default function UserMenu({
  displayName,
  minecraftUsername,
  logoutAction,
}: {
  displayName: string;
  minecraftUsername: string | null;
  logoutAction: (formData: FormData) => Promise<void>;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const profileHref = minecraftUsername ? `/player/${minecraftUsername}` : '/auth';

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2.5 rounded-full border border-fg/10 bg-fg/[0.03] py-1.5 pl-1.5 pr-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/40 hover:bg-fg/[0.06]"
      >
        {minecraftUsername ? (
          <PlayerAvatar username={minecraftUsername} size={28} />
        ) : (
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/15 text-xs font-black uppercase text-accent">
            {displayName.slice(0, 1)}
          </span>
        )}
        <span className="text-sm font-semibold">{displayName}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-fg/40 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? '-rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-52 overflow-hidden rounded-2xl border border-fg/10 bg-panel shadow-2xl shadow-black/50"
        >
          <Link
            href={profileHref}
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm font-medium text-fg/80 transition-colors duration-200 hover:bg-fg/[0.06] hover:text-fg"
          >
            {t('userMenu.profile')}
          </Link>
          <Link
            href="/account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block border-t border-fg/5 px-4 py-3 text-sm font-medium text-fg/80 transition-colors duration-200 hover:bg-fg/[0.06] hover:text-fg"
          >
            {t('userMenu.accountSettings')}
          </Link>
          <form action={logoutAction} className="border-t border-fg/5">
            <button
              type="submit"
              role="menuitem"
              className="block w-full px-4 py-3 text-left text-sm font-medium text-red-300/80 transition-colors duration-200 hover:bg-red-500/10 hover:text-red-300"
            >
              {t('userMenu.logout')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
