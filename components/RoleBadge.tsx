import { formatRole } from '@/lib/format';
import { getKitBySlug } from '@/config/kits';
import KitIcon from '@/components/KitIcon';
import type { Locale } from '@/lib/i18n/locales';
import { translate } from '@/lib/i18n/translate';

/**
 * Compact Admin/Tester pill(s) for use anywhere a player's name shows up
 * outside their own profile page (tier list rows, the homepage's top-5
 * previews, ...) — reads straight off `Player.adminRole`/`testerKitSlugs`,
 * which every ranking row now carries. Shows both when an account is
 * both an admin and a tester, same as the full badge row on
 * /player/[username].
 *
 * Used from both server components (testers/page.tsx,
 * player/[username]/page.tsx) and client components (HeroInteractive,
 * TierlistClient) — rather than needing a React context (which a plain
 * server component can't read), every caller just passes its own
 * already-resolved `locale` down as a prop.
 */
export default function RoleBadge({
  adminRole,
  testerKitSlugs,
  wrap = true,
  locale = 'en',
}: {
  adminRole: string | null;
  testerKitSlugs: string[];
  /** true (default): badges wrap onto their own line(s) if there isn't
   *  room — used wherever the parent row can grow taller (tier list,
   *  profile page). Pass false for a fixed-height row (the homepage's
   *  top-5 preview card) — badges then stay on one line and simply get
   *  clipped by the parent's overflow-hidden instead of wrapping, since
   *  wrapping there would blow out the card's fixed row height. Either
   *  way the player's name (rendered by the caller, never by this
   *  component) is never the thing that gets squeezed. */
  wrap?: boolean;
  locale?: Locale;
}) {
  if (!adminRole && testerKitSlugs.length === 0) return null;

  return (
    <span className={`flex items-center gap-1 ${wrap ? 'shrink-0 flex-wrap' : 'min-w-0 flex-nowrap overflow-hidden'}`}>
      {adminRole && (
        <span className="inline-flex shrink-0 items-center rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent">
          {formatRole(adminRole, locale)}
        </span>
      )}
      {testerKitSlugs.length > 0 && (
        <span
          title={testerKitSlugs.map((slug) => getKitBySlug(slug)?.name ?? slug).join(', ')}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-fg/15 bg-fg/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-fg/70"
        >
          {translate(locale, 'role.tester')}
          <span className="flex items-center gap-0.5">
            {testerKitSlugs.slice(0, 4).map((slug) => {
              const kit = getKitBySlug(slug);
              if (!kit) return null;
              return <KitIcon key={slug} slug={kit.slug} name={kit.name} size={11} />;
            })}
            {testerKitSlugs.length > 4 && <span>+{testerKitSlugs.length - 4}</span>}
          </span>
        </span>
      )}
    </span>
  );
}
