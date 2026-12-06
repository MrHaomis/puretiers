import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { logout } from '@/lib/auth-actions';
import { accountsEnabled } from '@/lib/featureFlags';
import { getServerT } from '@/lib/i18n/server';
import NavLink from './NavLink';
import PlayerAvatar from './PlayerAvatar';
import LogoMark from './LogoMark';
import LanguageSwitcher from './i18n/LanguageSwitcher';
import ThemeToggle from './theme/ThemeToggle';

export default function Navbar() {
  // While accounts are disabled (see lib/featureFlags.ts), nobody can be
  // logged in through the normal flow — but check the flag first and
  // skip getSession() entirely in that case, so a stray leftover session
  // cookie from before the flag was flipped off never shows the
  // logged-in UI for a feature that's supposed to be hidden right now.
  const accounts = accountsEnabled();
  const session = accounts ? getSession() : null;
  const t = getServerT();

  return (
    <header className="sticky top-0 z-40 border-b border-fg/5 bg-black/60 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-4">
        {/* Grid (not flex+space-between) so the middle nav-links group sits on
            the page's true center line regardless of how wide the logo vs.
            the right-side controls are. */}
        <Link href="/" className="flex items-center gap-2 justify-self-start">
          <LogoMark />
          <span className="whitespace-nowrap font-black uppercase tracking-tight text-lg">
            Pure<span className="text-accent">Tiers</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 justify-self-center md:flex">
          <NavLink href="/">{t('nav.home')}</NavLink>
          <NavLink href="/tierlist">{t('nav.tierlist')}</NavLink>
          <NavLink href="/testers" prefetch={false}>
            {t('nav.requestTest')}
          </NavLink>
          <NavLink href="/mod">{t('nav.mod')}</NavLink>
          <NavLink href="/issues">{t('nav.issues')}</NavLink>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <LanguageSwitcher />
          <ThemeToggle toLightLabel={t('theme.toggleToLight')} toDarkLabel={t('theme.toggleToDark')} />

          {!accounts ? (
            // Accounts aren't live yet — a plain, non-interactive badge
            // instead of a login icon, so it's clear this is coming rather
            // than looking like a broken/missing button.
            <span
              title={t('nav.accountsComingSoonTitle')}
              className="hidden rounded-full border border-fg/10 bg-fg/[0.03] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-fg/40 md:inline-block"
            >
              {t('nav.accountsComingSoon')}
            </span>
          ) : session ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href={session.minecraftUsername ? `/player/${session.minecraftUsername}` : '/auth'}
                className="flex items-center gap-2.5 rounded-full border border-fg/10 bg-fg/[0.03] py-1.5 pl-1.5 pr-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/40 hover:bg-fg/[0.06]"
              >
                {session.minecraftUsername ? (
                  <PlayerAvatar username={session.minecraftUsername} size={28} />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/15 text-xs font-black uppercase text-accent">
                    {session.displayName.slice(0, 1)}
                  </span>
                )}
                <span className="text-sm font-semibold">{session.displayName}</span>
              </Link>
              <Link
                href="/account"
                title={t('nav.accountTitle')}
                className="rounded-full border border-fg/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-fg/50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/40 hover:text-fg/80"
              >
                {t('nav.account')}
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-full border border-fg/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-fg/50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-red-400/40 hover:text-red-300"
                >
                  {t('nav.logout')}
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth"
              title={t('nav.loginTitle')}
              className="hidden h-[38px] w-[38px] items-center justify-center rounded-full border border-fg/10 bg-fg/[0.03] text-fg/40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/35 hover:text-fg/75 md:flex"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
