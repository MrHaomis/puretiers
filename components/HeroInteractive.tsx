'use client';

import { useState } from 'react';
import Link from 'next/link';
import KitIcon from './KitIcon';
import PlayerAvatar from './PlayerAvatar';
import TierBadge from './TierBadge';
import RoleBadge from './RoleBadge';
import { flagEmoji } from '@/lib/flags';
import { useI18n } from './i18n/I18nProvider';
import type { KitDefinition } from '@/config/kits';
import type { PlayerWithTier } from '@/lib/types';

const ROW_HEIGHT = 56; // px — keeps the card's footprint stable whether it shows 2 rows or 5.

export default function HeroInteractive({
  kits,
  topPlayersByKit,
}: {
  kits: KitDefinition[];
  topPlayersByKit: Record<string, PlayerWithTier[]>;
}) {
  const { t, locale } = useI18n();
  const [selected, setSelected] = useState(kits[0]?.slug ?? '');
  const selectedKit = kits.find((k) => k.slug === selected);
  const players = topPlayersByKit[selected] ?? [];
  const isPartial = players.length > 0 && players.length < 5;

  return (
    <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-[192px_315px_1fr] lg:gap-[37px]">
      {/* ---------- Kit selector rail ---------- */}
      {/* Outer wrapper clips the scrollbar to the card's rounded corners —
          putting overflow-y-auto directly on the rounded/bordered element
          lets the browser's native scrollbar (square track + a rounded
          thumb) poke straight past the curved top/bottom corners. The
          inner div is the one that actually scrolls. */}
      <div className="order-2 glass-card max-h-[420px] overflow-hidden lg:order-1">
        <div className="flex h-full max-h-[420px] flex-col gap-1 overflow-y-auto p-2">
          {kits.map((kit) => {
            const active = kit.slug === selected;
            return (
              <button
                key={kit.slug}
                type="button"
                onClick={() => setSelected(kit.slug)}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  active
                    ? 'border-accent/40 bg-accent/15 text-accent shadow-glow-sm'
                    : 'border-transparent text-fg/60 hover:border-fg/10 hover:bg-fg/5 hover:text-fg'
                }`}
              >
                <KitIcon slug={kit.slug} name={kit.name} size={20} className="shrink-0" />
                <span className="truncate">{kit.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------- Top players card (tilted) ---------- */}
      <div className="order-1 lg:order-2" style={{ perspective: '1100px' }}>
        <div className="glass-card-interactive top-card-tilt p-5 shadow-2xl">
          <div className="mb-3 flex items-center gap-2 border-b border-fg/10 pb-3">
            {selectedKit && <KitIcon slug={selectedKit.slug} name={selectedKit.name} size={22} />}
            <span className="font-bold">{selectedKit?.name}</span>
            <span className="ml-auto text-[11px] font-semibold uppercase tracking-wide text-fg/40">
              {t('hero.top', { count: Math.min(5, players.length) })}
            </span>
          </div>

          <div
            className={`flex flex-col gap-1.5 ${isPartial ? 'justify-center' : ''}`}
            style={{ minHeight: ROW_HEIGHT * 5 }}
          >
            {players.length === 0 && (
              <p className="flex h-full items-center justify-center text-center text-sm text-fg/40">
                {t('hero.noPlayersRanked')}
              </p>
            )}

            {players.map((p, i) => (
              <Link
                key={p.id}
                href={`/player/${p.username}`}
                className={`flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-fg/5 ${
                  isPartial ? 'justify-center text-center' : ''
                }`}
                style={{ minHeight: ROW_HEIGHT - 8 }}
              >
                <span className="w-5 shrink-0 text-center text-sm font-black text-fg/30">#{i + 1}</span>
                <PlayerAvatar username={p.username} size={32} />
                <span className={`flex min-w-0 items-center gap-1.5 ${isPartial ? '' : 'flex-1'}`}>
                  {/* No max-width/truncate here -- the username must always
                      show in full. It's the role badge next to it that
                      gives way (flex-1 + overflow-hidden below) if the row
                      gets tight, never the name. */}
                  <span className="shrink-0 whitespace-nowrap text-sm font-semibold">{p.username}</span>
                  {/* Fixed-height row (see ROW_HEIGHT) — badges must not
                      wrap onto a second line, so they stay on one line and
                      get clipped by overflow-hidden instead if there's no
                      room, same as the name never being the one to shrink. */}
                  {!isPartial && (
                    <span className="min-w-0 flex-1 overflow-hidden">
                      <RoleBadge adminRole={p.adminRole} testerKitSlugs={p.testerKitSlugs} wrap={false} locale={locale} />
                    </span>
                  )}
                </span>
                <span>{flagEmoji(p.countryCode)}</span>
                <TierBadge tier={p.tier} size="sm" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Headline ---------- */}
      <div className="order-3 text-center lg:text-left">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('hero.eyebrow')}</p>
        <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
          {t('hero.headlineLine1')}
          <br />
          {t('hero.headlineLine2Prefix')}{' '}
          <span className="text-accent drop-shadow-[0_0_30px_rgba(34,197,94,0.5)]">{t('hero.headlineAccent')}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[354px] text-fg/60 lg:mx-0">{t('hero.description', { count: kits.length })}</p>
        {/* The actual "Explore more" control is the fixed bottom-center pill
            (see <ExploreLink /> in app/page.tsx) — it scrolls to #explore and
            fades based on scroll position, matching puretiers.html. */}
      </div>
    </div>
  );
}
