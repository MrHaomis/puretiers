import type { Metadata } from 'next';
import { getSession } from '@/lib/auth';
import { accountsEnabled } from '@/lib/featureFlags';
import { getServerT } from '@/lib/i18n/server';
import IssueReportForm from '@/components/IssueReportForm';

export const metadata: Metadata = {
  title: 'Report an Issue — PureTiers',
  description: 'Found a bug on the website or in the PureTiers Tags mod? Let us know here.',
};

export default function IssuesPage() {
  const session = accountsEnabled() ? getSession() : null;
  const t = getServerT();

  return (
    <div className="mx-auto max-w-[738px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mx-auto mb-10 max-w-[560px] text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('issues.eyebrow')}</p>
        <h1 className="text-balance text-3xl font-black uppercase tracking-tight sm:text-4xl">{t('issues.title')}</h1>
        <p className="mx-auto mt-3.5 max-w-[480px] text-fg/60">{t('issues.description')}</p>
      </div>

      <IssueReportForm isSignedIn={Boolean(session)} />
    </div>
  );
}
