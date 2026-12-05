import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AmbientGlow from '@/components/AmbientGlow';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import { I18nProvider } from '@/components/i18n/I18nProvider';
import { getLocale } from '@/lib/i18n/server';
import { localeDir } from '@/lib/i18n/locales';
import { getTheme } from '@/lib/theme';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'PureTiers — The Best Overall Tier List',
  description:
    'PureTiers ranks Minecraft PvP players across every kit — Sword, UHC, Pot, Axe, Crystal, SMP, Mace and more.',
};

// Runs before paint, in <head>, so a first-ever visitor (no pt_theme
// cookie yet) whose OS prefers light mode doesn't see a flash of the
// server-rendered dark default before this corrects it. Once a cookie
// exists (this script sets one right here if it had to flip anything,
// and ThemeToggle sets one on every manual toggle), every later
// request is rendered with the right theme server-side already and
// this script has nothing to do.
const NO_FLASH_THEME_SCRIPT = `
(function () {
  try {
    var m = document.cookie.match(/(?:^|; )pt_theme=([^;]*)/);
    if (!m && window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.classList.remove('dark');
      document.cookie = 'pt_theme=light; path=/; max-age=31536000; SameSite=Lax';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = getLocale();
  const theme = getTheme();
  const dir = localeDir(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${theme === 'dark' ? 'dark' : ''}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_THEME_SCRIPT }} />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-bg font-sans text-fg antialiased">
        <I18nProvider initialLocale={locale}>
          <AmbientGlow />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CookieConsent />
        </I18nProvider>
      </body>
    </html>
  );
}
