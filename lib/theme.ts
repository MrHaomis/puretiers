import { cookies } from 'next/headers';
import { THEME_COOKIE } from './theme-constants';

export { THEME_COOKIE };

/**
 * Server-side theme resolution. Defaults to 'dark' (the site's original,
 * only look) whenever no cookie has been set yet — a first-time visitor
 * whose OS prefers light mode still briefly sees this default on the
 * very first server-rendered byte, but the inline script in
 * app/layout.tsx's <head> (which runs before paint) immediately
 * corrects that client-side for that one case, so there's no visible
 * flash in practice. Once a cookie exists (the user toggled it, or that
 * inline script set one), every subsequent request — including the
 * server-rendered HTML — honors it exactly, every time.
 */
export function getTheme(): 'light' | 'dark' {
  const value = cookies().get(THEME_COOKIE)?.value;
  return value === 'light' ? 'light' : 'dark';
}
