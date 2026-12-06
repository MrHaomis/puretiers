import type { Metadata } from 'next';
import { getServerT } from '@/lib/i18n/server';

const DOWNLOAD_URL = 'https://modrinth.com/project/puretiers#download';

export const metadata: Metadata = {
  title: 'PureTiers Tags Mod — PureTiers',
  description: 'Download the PureTiers Tags Minecraft mod — shows your PvP kit rank next to your name in-game.',
};

export default function ModPage() {
  const t = getServerT();

  const features = [
    { title: t('mod.feature1Title'), body: t('mod.feature1Body') },
    { title: t('mod.feature2Title'), body: t('mod.feature2Body') },
    { title: t('mod.feature3Title'), body: t('mod.feature3Body') },
  ];

  return (
    <div className="mx-auto max-w-[738px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mx-auto max-w-[560px] text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{t('mod.eyebrow')}</p>
        <h1 className="text-balance text-3xl font-black uppercase tracking-tight sm:text-4xl">{t('mod.title')}</h1>
        <p className="mx-auto mt-3.5 max-w-[480px] text-fg/60">{t('mod.description')}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-[18px] sm:flex-row">
          <a href={DOWNLOAD_URL} target="_blank" rel="noopener" className="btn-primary px-[38px] py-[18px] text-[17px]">
            {t('mod.download')}
          </a>
          <a
            href="/issues"
            className="rounded-full border border-fg/10 px-[38px] py-[18px] text-[17px] font-semibold text-fg/70 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/35 hover:text-fg"
          >
            {t('mod.reportIssue')}
          </a>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="glass-card-interactive flex flex-col gap-2 p-6">
            <div className="text-sm font-bold text-fg">{f.title}</div>
            <p className="text-sm text-fg/55">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="glass-card mt-10 p-6 text-sm text-fg/55 sm:p-8">
        <p>
          <span className="font-semibold text-fg/80">{t('mod.serverNoteLabel')}</span> {t('mod.serverNoteBody')}
        </p>
      </div>
    </div>
  );
}
