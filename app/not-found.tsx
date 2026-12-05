import Link from 'next/link';
import { getServerT } from '@/lib/i18n/server';

export default function NotFound() {
  const t = getServerT();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">{t('notFound.title')}</h1>
      <p className="mt-4 max-w-md text-fg/60">{t('notFound.desc')}</p>
      <Link href="/" className="btn-primary mt-8">
        {t('error.backToHome')}
      </Link>
    </div>
  );
}
