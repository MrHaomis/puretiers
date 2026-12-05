import type { Metadata } from 'next';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { accountsEnabled } from '@/lib/featureFlags';
import AuthTabs from '@/components/AuthTabs';
import { getServerT } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Login / Register — PureTiers',
  description: 'Sign in to your PurePixz account or create a new one.',
};

export default function AuthPage() {
  // Accounts aren't live yet (see lib/featureFlags.ts) — show an
  // informative "coming soon" card instead of the login/register form,
  // rather than silently redirecting someone who bookmarked this link.
  if (!accountsEnabled()) {
    const t = getServerT();
    return (
      <div className="relative flex min-h-[calc(100vh-68px)] items-center justify-center overflow-hidden px-6 py-16 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
        />
        <div className="glass-card relative z-10 w-full max-w-[480px] p-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('auth.comingSoon')}</p>
          <h1 className="mb-3 text-2xl font-black uppercase tracking-tight sm:text-3xl">{t('auth.notLiveYet')}</h1>
          <p className="text-fg/60">{t('auth.notLiveDesc')}</p>
          <a href="https://discord.gg/6mUrNJ7Urs" target="_blank" rel="noopener" className="btn-primary mt-8 inline-block px-[38px] py-[18px] text-[17px]">
            {t('auth.joinDiscord')}
          </a>
        </div>
      </div>
    );
  }

  // Already logged in — nothing to do here.
  const session = getSession();
  if (session) redirect('/');

  return (
    <div className="relative flex min-h-[calc(100vh-68px)] items-center justify-center overflow-hidden px-6 py-16 sm:px-8">
      {/* Ambient glow behind the card, same accent as the rest of the site. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div className="relative z-10 w-full">
        <Suspense fallback={null}>
          <AuthTabs />
        </Suspense>
      </div>
    </div>
  );
}
