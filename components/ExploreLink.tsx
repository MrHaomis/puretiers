'use client';

import { useEffect, useState } from 'react';
import { useI18n } from './i18n/I18nProvider';

/**
 * Fixed, bottom-center pill, only meant to be seen right at the very top of
 * the homepage — fades out as soon as you scroll down, fades back in once
 * you've scrolled back up to the top. Hidden on touch/mobile widths, same
 * cutoff as the ambient cursor glow.
 */
export default function ExploreLink() {
  const { t } = useI18n();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    function update() {
      setHidden(window.scrollY > 24);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
      className={`group fixed bottom-7 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/[0.14] bg-black/60 py-2.5 pl-6 pr-2.5 text-[15px] font-semibold text-white/75 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/45 hover:bg-accent/10 hover:text-white hover:shadow-[0_0_24px_rgba(34,197,94,0.25)] sm:flex ${
        hidden ? 'pointer-events-none translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <span>
        {t('explore.explore')} <span className="text-accent">{t('explore.more')}</span>
      </span>
      <span className="flex h-[30px] w-[30px] shrink-0 animate-bounce items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/70 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-accent/50 group-hover:bg-accent/15 group-hover:text-accent group-hover:shadow-[0_0_16px_rgba(34,197,94,0.3)]">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </button>
  );
}
