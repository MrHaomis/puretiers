'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import KitIcon from './KitIcon';
import PlayerAvatar from './PlayerAvatar';
import TierBadge from './TierBadge';
import RoleBadge from './RoleBadge';
import { flagEmoji } from '@/lib/flags';
import { aggregateRows, filterRawRows, type RawTierRow } from '@/lib/rank';
import { ALL_KIT_SLUG, type KitDefinition } from '@/config/kits';
import { useI18n } from './i18n/I18nProvider';

// Page count is NOT hard-coded — it's always ceil(player count / page
// size), recomputed from the live, filtered row count on every render. As
// the real player count grows, the exact same code keeps working with no
// changes needed here.
const RANK_PAGE_SIZE = 10;

export default function TierlistClient({
  kits,
  rows,
  countries,
  initialKit,
  initialSearch,
}: {
  kits: KitDefinition[];
  rows: RawTierRow[];
  countries: string[];
  initialKit?: string;
  initialSearch?: string;
}) {
  const { t, locale } = useI18n();
  const validInitialKit =
    initialKit && (initialKit === ALL_KIT_SLUG || kits.some((k) => k.slug === initialKit)) ? initialKit : ALL_KIT_SLUG;
  const [activeKit, setActiveKit] = useState<string>(validInitialKit);
  const [country, setCountry] = useState<string>('');
  const [search, setSearch] = useState<string>(initialSearch ?? '');
  const [page, setPage] = useState(1);

  const isAllTab = activeKit === ALL_KIT_SLUG;
  const kitSlugsFilter = isAllTab ? null : [activeKit];

  function selectKit(slug: string) {
    setActiveKit(slug);
    setPage(1);
  }

  const ranked = useMemo(() => {
    const filtered = filterRawRows(rows, { kitSlugs: kitSlugsFilter, country: country || null, search });
    return aggregateRows(filtered);
  }, [rows, kitSlugsFilter, country, search]);

  const totalPages = Math.max(1, Math.ceil(ranked.length / RANK_PAGE_SIZE));
  const clampedPage = Math.min(Math.max(page, 1), totalPages);
  const pageItems = ranked.slice((clampedPage - 1) * RANK_PAGE_SIZE, clampedPage * RANK_PAGE_SIZE);

  return (
    <div className="mx-auto max-w-[985px] px-6 pb-24 pt-28 sm:px-8">
      {/* ---------- Search ---------- */}
      <div className="mb-8 mt-6">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder={t('tierlist.searchPlaceholder')}
          className="w-full rounded-xl border border-fg/10 bg-fg/[0.04] px-4 py-3.5 text-sm text-fg placeholder:text-fg/30 outline-none transition-colors focus:border-accent/50 focus:bg-fg/[0.06]"
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-[25px] lg:grid-cols-[246px_1fr]">
        {/* ---------- Sidebar: country + the only kit picker ---------- */}
        {/* Sits visually on the LEFT on desktop (order-1), matching the
            homepage's left-side kit rail. On mobile, where the grid
            collapses to one column, it drops back below the ranking list
            (order-2) so the actual rankings are the first thing read. */}
        <aside className="order-2 flex flex-col gap-5 lg:order-1">
          <div className="glass-card p-4">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-fg/40">{t('tierlist.country')}</h3>
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-fg/10 bg-fg/[0.04] px-3 py-2 text-sm text-fg outline-none transition-colors focus:border-accent/50"
            >
              <option value="" className="bg-panel">
                {t('tierlist.allCountries')}
              </option>
              {countries.map((code) => (
                <option key={code} value={code} className="bg-panel">
                  {flagEmoji(code)} {code}
                </option>
              ))}
            </select>
          </div>

          {/* Single-select kit list — the only kit picker now (the old tab
              bar above the ranking list is gone), sized up ~1.5x versus the
              bar/checkbox list it replaces. */}
          {/* overflow-hidden on the rounded card itself — belt-and-braces
              alongside the inner scrollable div's own padding inset, so the
              native scrollbar can never visually poke past the card's
              rounded corners, same fix as the homepage's kit rail. */}
          <div className="glass-card overflow-hidden p-4">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-fg/40">{t('tierlist.kit')}</h3>
            <div className="flex max-h-[480px] flex-col gap-1.5 overflow-y-auto pr-0.5">
              <button
                type="button"
                onClick={() => selectKit(ALL_KIT_SLUG)}
                className={`w-full rounded-2xl border px-4 py-3 text-left text-[21px] font-semibold leading-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isAllTab
                    ? 'border-accent/40 bg-accent/15 text-accent shadow-glow-sm'
                    : 'border-transparent text-fg/60 hover:border-fg/10 hover:bg-fg/5 hover:text-fg'
                }`}
              >
                {t('tierlist.all')}
              </button>
              {kits.map((kit) => {
                const active = activeKit === kit.slug;
                return (
                  <button
                    key={kit.slug}
                    type="button"
                    onClick={() => selectKit(kit.slug)}
                    className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3 text-left text-[21px] font-semibold leading-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active
                        ? 'border-accent/40 bg-accent/15 text-accent shadow-glow-sm'
                        : 'border-transparent text-fg/60 hover:border-fg/10 hover:bg-fg/5 hover:text-fg'
                    }`}
                  >
                    <KitIcon slug={kit.slug} name={kit.name} size={24} className="shrink-0" />
                    <span className="truncate">{kit.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ---------- Ranking list ---------- */}
        <div className="order-1 glass-card divide-y divide-fg/5 overflow-hidden lg:order-2">
          {ranked.length === 0 && (
            <p className="px-6 py-10 text-center text-sm text-fg/40">{t('tierlist.noMatches')}</p>
          )}
          {pageItems.map((row) => (
            <Link
              key={row.player.id}
              href={`/player/${row.player.username}`}
              className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-fg/5 sm:px-6"
            >
              <span className="w-8 shrink-0 text-center text-base font-black text-fg/30">#{row.rank}</span>
              <PlayerAvatar username={row.player.username} size={36} />
              {/* The username must always stay fully legible, however many
                  badges a player has — so the username itself never
                  shrinks (shrink-0, just capped + truncated for the rare
                  absurdly-long name), and the badge row is the one that
                  wraps onto its own line(s) below it when space is tight. */}
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                <span className="max-w-[55%] shrink-0 truncate text-sm font-semibold sm:max-w-[240px] sm:text-base">
                  {row.player.username}
                </span>
                <RoleBadge adminRole={row.player.adminRole} testerKitSlugs={row.player.testerKitSlugs} locale={locale} />
              </span>
              <span className="shrink-0 text-lg" title={row.player.countryCode ?? undefined}>
                {flagEmoji(row.player.countryCode)}
              </span>
              <span className="w-16 shrink-0 text-right text-sm font-bold text-accent sm:w-20">
                {row.score} {t('tierlist.pts')}
              </span>
              <span className="hidden shrink-0 flex-wrap justify-end gap-1 sm:flex sm:w-auto sm:max-w-[260px]">
                {row.tiers.slice(0, 6).map((tier) => (
                  <TierBadge key={tier.kitSlug} tier={tier.tier} size="sm" />
                ))}
              </span>
            </Link>
          ))}

          {/* Rank numbers already reflect each player's absolute position in
              the full ranking, so they stay correct across pages (e.g. page
              2 starts at #11) instead of resetting to #1 each time. */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 border-t border-fg/[0.08] px-4 py-5">
              <button
                type="button"
                disabled={clampedPage <= 1}
                onClick={() => setPage(clampedPage - 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-fg/[0.14] bg-fg/[0.04] px-4 py-2 text-[13px] font-semibold text-fg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:border-accent/50 enabled:hover:bg-accent/10 enabled:hover:shadow-[0_0_16px_rgba(34,197,94,0.25)] disabled:cursor-default disabled:opacity-30"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                {t('tierlist.previous')}
              </button>
              <span className="text-[13px] font-semibold text-fg/45">
                {t('tierlist.pageOf', { page: clampedPage, total: totalPages })}
              </span>
              <button
                type="button"
                disabled={clampedPage >= totalPages}
                onClick={() => setPage(clampedPage + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-fg/[0.14] bg-fg/[0.04] px-4 py-2 text-[13px] font-semibold text-fg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:border-accent/50 enabled:hover:bg-accent/10 enabled:hover:shadow-[0_0_16px_rgba(34,197,94,0.25)] disabled:cursor-default disabled:opacity-30"
              >
                {t('tierlist.next')}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
