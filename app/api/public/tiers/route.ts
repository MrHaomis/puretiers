import { NextResponse } from 'next/server';
import { getPlayersTiersBatch } from '@/lib/db';

// Plausible Minecraft usernames only: 1-16 chars, letters/digits/underscore.
// This is a public, unauthenticated endpoint, so malformed input is just
// dropped rather than trusted into a query.
const USERNAME_PATTERN = /^[A-Za-z0-9_]{1,16}$/;

// Generous enough for an entire server's tab list in one request, small
// enough that a request can't be used to force a huge query.
const MAX_USERNAMES = 100;

/**
 * Public, read-only, unauthenticated batch tier lookup.
 *
 * POST { "usernames": ["Foo", "Bar", ...] }
 * ->   { "players": [{ "username": "Foo", "uuid": "...", "tiers": { "creeper": "HT3", ... } }, ...] }
 *
 * Built for the PureTiers Minecraft mod (nametag + tab-list tier overlay),
 * but open to anyone — it exposes nothing that isn't already visible on
 * individual /players/<username> profile pages, just batched so the mod
 * doesn't have to make one request per visible player every tick.
 *
 * Always goes through getPlayersTiersBatch() in lib/db.ts, which only ever
 * uses the read-only Turso client — never the write token.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const rawUsernames = body.usernames;
  if (!Array.isArray(rawUsernames)) {
    return NextResponse.json({ error: '"usernames" must be an array of strings.' }, { status: 400 });
  }

  if (rawUsernames.length === 0) {
    return NextResponse.json({ players: [] });
  }

  if (rawUsernames.length > MAX_USERNAMES) {
    return NextResponse.json({ error: `Too many usernames (max ${MAX_USERNAMES} per request).` }, { status: 400 });
  }

  // Dedupe case-insensitively (Minecraft usernames are case-preserving but
  // not case-sensitive) and silently drop anything that isn't a plausible
  // username instead of erroring the whole batch over one bad entry.
  const seen = new Set<string>();
  const usernames: string[] = [];
  for (const raw of rawUsernames) {
    if (typeof raw !== 'string') {
      return NextResponse.json({ error: 'Every entry in "usernames" must be a string.' }, { status: 400 });
    }
    const trimmed = raw.trim();
    if (!USERNAME_PATTERN.test(trimmed)) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    usernames.push(trimmed);
  }

  if (usernames.length === 0) {
    return NextResponse.json({ players: [] });
  }

  const players = await getPlayersTiersBatch(usernames);
  return NextResponse.json({ players });
}
