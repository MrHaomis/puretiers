import type { Metadata } from 'next';
import Link from 'next/link';
import { getServerT } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'What Is PureTiers? — PureTiers',
  description:
    'A simple, jargon-free explanation of what PureTiers is, what a "tier" and a "kit" are, and how the ranking process works.',
};

export default function AboutPage() {
  const t = getServerT();

  const sections = [
    { title: t('about.simpleTitle'), body: t('about.simpleBody') },
    { title: t('about.tierTitle'), body: t('about.tierBody') },
    { title: t('about.kitTitle'), body: t('about.kitBody') },
    { title: t('about.howTitle'), body: t('about.howBody') },
    { title: t('about.safetyTitle'), body: t('about.safetyBody') },
  ];

  return (
    <div className="mx-auto max-w-[692px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('about.eyebrow')}</p>
        <h1 className="text-balance text-3xl font-black uppercase tracking-tight sm:text-4xl">{t('about.title')}</h1>
        <p className="mx-auto mt-3.5 max-w-[540px] text-fg/60">{t('about.intro')}</p>
      </div>

      <div className="flex flex-col gap-4">
        {sections.map((s) => (
          <div key={s.title} className="glass-card-interactive p-6 sm:p-7">
            <h2 className="mb-2 text-lg font-bold">{s.title}</h2>
            <p className="leading-relaxed text-fg/70">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('about.ctaTitle')}</p>
        <div className="flex flex-col items-center justify-center gap-[18px] sm:flex-row">
          <Link href="/tierlist" className="btn-primary px-[38px] py-[18px] text-[17px]">
            {t('home.viewFullTierList')}
          </Link>
          <a
            href="https://discord.gg/6mUrNJ7Urs"
            target="_blank"
            rel="noopener"
            className="btn-outline px-[38px] py-[18px] text-[17px]"
          >
            {t('testers.applyInDiscord')}
          </a>
        </div>
      </div>
    </div>
  );
}
