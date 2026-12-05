import type { Metadata } from 'next';
import Image from 'next/image';
import { flagEmoji } from '@/lib/flags';
import { getTesters } from '@/lib/db';
import { getKitBySlug } from '@/config/kits';
import KitIcon from '@/components/KitIcon';
import { formatRole } from '@/lib/format';
import { getLocale, getServerT } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Request a Test — PureTiers',
  description: 'Apply to get officially ranked by the PureTiers testing team.',
};

// Without this, Next.js would statically prerender the tester roster
// once at build time and never update it — so adding/removing a tester
// via the Discord bot's /addtester, /removetester, /stoptester would
// never show up on the live site until the next full rebuild/deploy.
// This makes the list always come straight from the database.
export const dynamic = 'force-dynamic';

export default async function TestersPage() {
  const testers = await getTesters();
  const locale = getLocale();
  const t = getServerT();

  return (
    <div className="mx-auto max-w-[738px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mx-auto mt-[72px] max-w-[692px] text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('testers.eyebrow')}</p>
        <h2 className="text-balance text-3xl font-black uppercase tracking-tight sm:text-4xl">
          {t('testers.title')}
        </h2>
        <p className="mx-auto mt-3.5 max-w-[354px] text-fg/60">{t('testers.description')}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-[18px] sm:flex-row">
          <a
            href="https://discord.gg/6mUrNJ7Urs"
            target="_blank"
            rel="noopener"
            className="btn-primary px-[38px] py-[18px] text-[17px]"
          >
            {t('testers.applyInDiscord')}
          </a>
        </div>
      </div>

      <h2 className="mb-7 mt-12 text-center text-xl font-black uppercase tracking-tight">{t('testers.ourTesters')}</h2>

      {testers.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-fg/40">{t('testers.noTesters')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {testers.map((tester) => (
            <div
              key={tester.accountId}
              className="glass-card-interactive flex flex-col items-center gap-2.5 p-6 text-center"
            >
              <Image
                src={`https://mc-heads.net/avatar/${encodeURIComponent(tester.username)}/112`}
                alt={tester.username}
                width={56}
                height={56}
                unoptimized
                style={{ imageRendering: 'pixelated' }}
                className="rounded-xl border border-fg/10"
              />
              <div className="text-sm font-bold">{tester.username}</div>
              <div className="flex items-center gap-1.5 text-[13px] text-fg/50">
                <span>{flagEmoji(tester.countryCode)}</span>
                <span className="font-semibold text-accent">{formatRole(tester.role, locale)}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
                {tester.kitSlugs.map((slug) => {
                  const kit = getKitBySlug(slug);
                  if (!kit) return null;
                  return (
                    <span
                      key={slug}
                      title={kit.name}
                      className="flex items-center gap-1 rounded-full border border-fg/10 bg-fg/[0.04] px-2 py-1 text-[11px] font-semibold text-fg/60"
                    >
                      <KitIcon slug={kit.slug} name={kit.name} size={14} />
                      {kit.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
