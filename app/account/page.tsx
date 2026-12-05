import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { getAccountById } from '@/lib/db';
import { accountsEnabled } from '@/lib/featureFlags';
import AccountSettingsClient from '@/components/AccountSettingsClient';
import { getServerT } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'My Account — PureTiers',
  description: 'Manage your PurePixz account.',
};

// Always fresh — this shows live, sensitive account state (email, status),
// never a stale cached render.
export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  // Accounts are hidden site-wide right now (see lib/featureFlags.ts) —
  // nobody should land here even with an old session cookie.
  if (!accountsEnabled()) redirect('/');

  const session = getSession();
  if (!session) redirect('/auth');

  const account = await getAccountById(session.accountId);
  if (!account) redirect('/auth');

  const t = getServerT();

  return (
    <div className="mx-auto max-w-[560px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('account.myAccount')}</p>
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">{t('account.settingsTitle')}</h1>
        <p className="mx-auto mt-3.5 max-w-[420px] text-fg/60">{t('account.signedInAs', { email: account.email })}</p>
      </div>

      <AccountSettingsClient currentEmail={account.email} />
    </div>
  );
}
