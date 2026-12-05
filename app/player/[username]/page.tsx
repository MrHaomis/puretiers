import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getPlayerProfile } from '@/lib/db';
import { getKitBySlug } from '@/config/kits';
import { flagEmoji } from '@/lib/flags';
import { formatRole } from '@/lib/format';
import TierBadge from '@/components/TierBadge';
import KitIcon from '@/components/KitIcon';
import { getLocale, getServerT } from '@/lib/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: { username: string };
}): Promise<Metadata> {
  return { title: `${params.username} — PureTiers` };
}

// Player profiles change constantly (new results, rank/admin/tester
// badges from the Discord bot) — never statically cache this page.
export const dynamic = 'force-dynamic';

export default async function PlayerPage({ params }: { params: { username: string } }) {
  // Never null — an unknown username comes back as a "virtual" profile
  // (real/default skin, everything else at its empty default) instead of
  // a 404, so visiting any Minecraft username always shows something.
  const profile = await getPlayerProfile(params.username);
  const locale = getLocale();
  const t = getServerT();

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-28 sm:px-8">
      <Link href="/tierlist" className="mb-8 inline-block text-sm font-semibold text-fg/50 hover:text-fg">
        ← {t('player.back')}
      </Link>

      {/* ---------- Header ---------- */}
      <div className="glass-card flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left">
        <Image
          src={`https://mc-heads.net/body/${encodeURIComponent(profile.username)}/220`}
          alt={profile.username}
          width={140}
          height={220}
          unoptimized
          style={{ imageRendering: 'pixelated' }}
          className="shrink-0 drop-shadow-[0_0_40px_rgba(34,197,94,0.25)]"
        />
        <div>
          <p className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-fg/40 sm:justify-start">
            <span className="text-xl">{flagEmoji(profile.countryCode)}</span>
            {profile.countryCode ?? t('player.unknown')}
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">{profile.username}</h1>

          {/* Admin/Tester badges — purely read from purepixz_admins /
              puretiers_testers. There's no UI anywhere (registration or
              otherwise) that lets an account grant itself either role; both
              are only ever set by someone running SQL directly against the
              database. */}
          {(profile.adminRole || profile.testerKitSlugs.length > 0) && (
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              {profile.adminRole && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent shadow-glow-sm">
                  {formatRole(profile.adminRole, locale)}
                </span>
              )}
              {profile.testerKitSlugs.length > 0 && (
                <span
                  title={profile.testerKitSlugs
                    .map((slug) => getKitBySlug(slug)?.name ?? slug)
                    .join(', ')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-fg/15 bg-fg/[0.06] px-3 py-1 text-xs font-bold uppercase tracking-wide text-fg/70"
                >
                  {formatRole(profile.testerRole ?? 'tester', locale)} · {profile.testerKitSlugs.length}{' '}
                  {profile.testerKitSlugs.length === 1 ? t('player.kit') : t('player.kits')}
                </span>
              )}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <div className="glass-card px-4 py-2">
              <p className="text-xs uppercase tracking-wide text-fg/40">{t('player.overallRank')}</p>
              <p className="text-2xl font-black text-accent">{profile.rank ? `#${profile.rank}` : '—'}</p>
            </div>
            <div className="glass-card px-4 py-2">
              <p className="text-xs uppercase tracking-wide text-fg/40">{t('player.totalPoints')}</p>
              <p className="text-2xl font-black">{profile.overallPoints}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Ranked kits (unranked kits are simply never in this list) ---------- */}
      <h2 className="mb-4 mt-12 text-xl font-black uppercase tracking-tight">{t('player.rankedKits')}</h2>
      {profile.tiers.length === 0 ? (
        <p className="text-sm text-fg/40">{t('player.notRanked')}</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {profile.tiers.map((t2) => {
            const kit = getKitBySlug(t2.kitSlug);
            return (
              <div
                key={t2.kitSlug}
                className="glass-card-interactive flex flex-col items-center gap-3 p-5 text-center"
              >
                <KitIcon slug={t2.kitSlug} name={kit?.name ?? t2.kitSlug} size={36} />
                <p className="text-sm font-semibold">{kit?.name ?? t2.kitSlug}</p>
                <TierBadge tier={t2.tier} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
