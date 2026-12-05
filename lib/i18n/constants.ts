// Split out from lib/i18n/server.ts on purpose: that file imports
// `next/headers`, which is server-only and breaks the build the moment
// ANY client component imports anything from that module (even a plain
// string constant) — Next.js bundles the whole module graph, `next/headers`
// and all, into the client bundle and fails with "You're importing a
// component that needs next/headers... not supported in the pages/
// directory" (a generic/misleading message that really just means
// "this ended up in a client bundle").
//
// Client components (I18nProvider) import the cookie name from here
// instead, so they never pull in `next/headers` at all.
export const LOCALE_COOKIE = 'pt_lang';
