// Split out from lib/theme.ts on purpose: that file imports
// `next/headers`, which is server-only and breaks the build the moment
// ANY client component imports anything from that module (even a plain
// string constant) — see lib/i18n/constants.ts for the full explanation.
//
// ThemeToggle (a client component) imports the cookie name from here
// instead, so it never pulls in `next/headers` at all.
export const THEME_COOKIE = 'pt_theme';
