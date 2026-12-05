import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAccountByDeletionToken } from '@/lib/db';
import { accountsEnabled } from '@/lib/featureFlags';
import DeleteConfirmClient from '@/components/DeleteConfirmClient';
import { getServerT } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Confirm Account Deletion — PureTiers',
};

export const dynamic = 'force-dynamic';

export default async function DeleteConfirmPage({ searchParams }: { searchParams: { token?: string } }) {
  // Accounts are hidden site-wide right now (see lib/featureFlags.ts) —
  // no new deletion links can be generated while this is off anyway.
  if (!accountsEnabled()) redirect('/');

  const token = searchParams.token ?? '';
  const t = getServerT();
  // Reading the token here only LOOKS UP the account it belongs to — it
  // never deletes anything. The actual delete only happens if the person
  // clicks the button on DeleteConfirmClient, which calls
  // confirmAccountDeletionAction(token) itself. This split is deliberate:
  // some email clients/security scanners automatically open every link in
  // an inbox once to check it's safe, and this page rendering must be a
  // no-op for that to be harmless.
  const match = token ? await getAccountByDeletionToken(token) : null;
  const expired = match ? match.tokenExpiresAt.getTime() < Date.now() : false;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[480px] items-center px-6 py-16 sm:px-8">
      <div className="glass-card w-full p-8 text-center">
        {!match || expired ? (
          <>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-fg/40">{t('delete.accountDeletion')}</p>
            <h1 className="mb-3 text-2xl font-black uppercase">
              {expired ? t('delete.linkExpired') : t('delete.invalidLink')}
            </h1>
            <p className="text-fg/60">
              {expired ? t('delete.linkExpiredDesc') : t('delete.invalidLinkDesc')}
            </p>
          </>
        ) : (
          <DeleteConfirmClient token={token} email={match.email} />
        )}
      </div>
    </div>
  );
}
