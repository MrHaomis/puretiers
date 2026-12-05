import Link from 'next/link';
import { KITS } from '@/config/kits';
import { getTopPlayersForAllKits } from '@/lib/db';
import { getServerT } from '@/lib/i18n/server';
import HeroInteractive from '@/components/HeroInteractive';
import ExploreLink from '@/components/ExploreLink';

// This page has no dynamic signal of its own (no searchParams/cookies),
// so Next.js would otherwise statically prerender it ONCE at build time
// and keep serving that frozen snapshot forever — including whatever
// USE_TEST_DATA/Turso state was active during the build. That's exactly
// what caused stale/fake player data to show up on client-side
// navigation while a full reload (which hits /tierlist, a dynamic route)
// showed the real thing. Forcing dynamic rendering makes this page query
// the live database on every single request, same as /tierlist.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const topPlayersByKit = await getTopPlayersForAllKits(
    KITS.map((k) => k.slug),
    5
  );
  const t = getServerT();

  return (
    <>
      {/* ---------- Hero ---------- */}
      {/* Fills the remaining viewport height below the sticky nav and
          centers its content vertically, so the secondary CTA section only
          comes into view once the visitor actually scrolls down. */}
      <section className="full-screen-section relative flex items-center px-6 pb-[128px] pt-0 sm:px-8">
        <div className="mx-auto w-full max-w-[985px]">
          <HeroInteractive kits={KITS} topPlayersByKit={topPlayersByKit} />
        </div>
      </section>
      <ExploreLink />

      {/* ---------- Secondary CTA section ---------- */}
      <section id="explore" className="relative scroll-mt-20 border-t border-fg/5 px-6 py-32 text-center">
        <div className="mx-auto max-w-[554px] animate-fade-up">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('home.readyToRankUp')}</p>
          <h2 className="text-3xl font-black uppercase tracking-tight text-balance sm:text-4xl">
            {t('home.fullTierList')}
          </h2>
          <p className="mx-auto mt-4 max-w-[354px] text-fg/60">{t('home.fullTierListDesc')}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-[18px] sm:flex-row">
            <Link href="/tierlist" className="btn-primary px-[38px] py-[18px] text-[17px]">
              {t('home.viewFullTierList')}
            </Link>
            <Link href="/about" className="btn-outline px-[38px] py-[18px] text-[17px]">
              {t('home.learnMore')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
