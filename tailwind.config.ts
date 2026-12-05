import type { Config } from 'tailwindcss';

const config: Config = {
  // Dark mode is driven by a `dark` class on <html> (see app/layout.tsx
  // and components/theme/ThemeToggle.tsx) rather than Tailwind's default
  // `prefers-color-scheme` media strategy — the site needs a manual
  // light/dark toggle the user controls, on top of (not instead of)
  // respecting the OS preference on first visit.
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // bg/panel/fg are CSS-variable-backed (see app/globals.css),
        // flipping automatically between the light and dark palettes —
        // every `bg-bg`, `bg-panel`, `text-fg`, `border-fg/10`, etc.
        // across the app updates with zero per-usage dark: prefixes.
        // `fg` replaces every old literal `white` utility (text-white,
        // border-white, bg-white, divide-white, placeholder:text-white)
        // for exactly this reason.
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        panel: 'rgb(var(--color-panel) / <alpha-value>)',
        fg: 'rgb(var(--color-fg) / <alpha-value>)',
        accent: {
          DEFAULT: '#22C55E',
          bright: '#4ADE80',
          soft: '#10B981',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(34, 197, 94, 0.25)',
        'glow-sm': '0 0 16px rgba(34, 197, 94, 0.3)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
