# PureTiers

A Minecraft PvP tier-list platform, visually and functionally inspired by **Meta Tiers**. Built with Next.js (App Router), TypeScript, Tailwind CSS, and backed by Turso (libSQL) — with a built-in test dataset so the whole site works instantly, before you ever touch a database.

PureTiers shares its account system with the wider **PurePixz** ecosystem (Cosmetics and future products) — see `schema.sql` for the full, product-agnostic schema.

## Features

- **Homepage** — a full-height hero with a compact kit selector, a tilted glass "Top 5" card per kit (dynamically centered down to however many players actually exist, no empty placeholder rows), and a big "The Best Overall Tier List" headline.
- **`/tierlist`** — the full ranking: an "All" tab plus one tab per kit, a live search box, a country filter, and a multi-kit filter that only appears while "All" is selected.
- **`/player/[username]`** — a player profile with their full-body skin render, country, overall rank, and a card per kit they're actually ranked in (kits they aren't ranked in are simply never shown).
- **`/auth`** — a combined Login / Create Account page (tab toggle, no page change), backed by `/api/auth/login` and `/api/auth/register`. See "Accounts & auth" below.
- A soft green ambient glow that follows the cursor (disabled automatically on touch devices), glassmorphism cards, and neon-green hover micro-interactions throughout.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). That's it — no environment setup is required to try the site: it ships with **test mode on** by default, so it immediately renders a realistic 35-player sample dataset (see "Data modes" below).

## Data modes

PureTiers reads through one data access layer (`lib/db.ts`) that transparently switches between two sources:

1. **Test mode** — an in-memory sample dataset from `lib/test-data.ts`. No setup needed, but registration/login are disabled (there's no real database to write to).
2. **Turso mode** (live) — real data from the shared PurePixz [Turso](https://turso.tech) (libSQL) database, using the schema in `schema.sql`.

The switch is controlled entirely by `.env.local`:

```bash
cp .env.local.example .env.local
```

```ini
# .env.local

# "true"  -> always use the sample dataset, even if Turso credentials are set.
# "false" -> always use Turso (requires the three variables below).
# unset   -> uses Turso automatically once TURSO_DATABASE_URL + TURSO_READ_TOKEN
#            are filled in, and falls back to test data otherwise.
USE_TEST_DATA=false

TURSO_DATABASE_URL=
TURSO_READ_TOKEN=
TURSO_WRITE_TOKEN=
AUTH_SECRET=
```

Turso mode uses **two separate tokens**, matching the principle of least privilege:

- `TURSO_READ_TOKEN` — used for every public read (homepage, tier list, search, player profiles, and even the login lookup, since logging in only ever `SELECT`s). A site visitor's request can never reach a write path with this token.
- `TURSO_WRITE_TOKEN` — used **only** by `/api/auth/register`, to insert a new row into `purepixz_accounts` (and its matching empty `purepixz_cosmetics` row). Never sent to the browser.

### Switching on real data

1. Get your database's URL and create the two tokens:

   ```bash
   turso db show <db-name> --url
   turso db tokens create <db-name> --read-only   # -> TURSO_READ_TOKEN
   turso db tokens create <db-name>                # -> TURSO_WRITE_TOKEN
   ```

2. Paste the URL and both tokens into `.env.local`.
3. Generate a session secret and paste it in as `AUTH_SECRET`:

   ```bash
   openssl rand -base64 48
   ```

4. Set `USE_TEST_DATA=false`.
5. Apply the schema (safe to re-run — every statement is `IF NOT EXISTS`):

   ```bash
   turso db shell <db-name> < schema.sql
   ```

6. Restart the dev server. No code changes are needed — every page already reads through `lib/db.ts`, which now talks to Turso instead of the sample data.

## Accounts & auth

One PurePixz account (`purepixz_accounts`) covers every product — today that's PureTiers, later Cosmetics too.

- **`/auth`** — a single page with a Login / Create Account tab toggle (`components/AuthTabs.tsx`). Posts to the two API routes below.
- **`POST /api/auth/register`** (`app/api/auth/register/route.ts`) — validates input, checks email + Minecraft-username uniqueness, hashes the password, inserts the account (+ an empty `purepixz_cosmetics` row) with the write token, and signs the user in.
- **`POST /api/auth/login`** (`app/api/auth/login/route.ts`) — looks up the account (read token only), verifies the password, signs the user in. Always returns the same generic error on failure, whether the email doesn't exist or the password is wrong.
- **Sessions** (`lib/auth.ts`) — an HTTP-only, signed, expiring cookie. Reading a session (`getSession()`) works anywhere; issuing or clearing one only works from a Route Handler or Server Action, which is a Next.js restriction, not a bug.
- **Passwords** (`lib/password.ts`) — hashed with Node's built-in `crypto.scrypt`, never stored in plaintext.
- **Navbar** (`components/Navbar.tsx`) — a server component; shows "Login / Account" when signed out, or the user's avatar + display name + a one-click logout (a Server Action form, no client JS) when signed in.

> **Why no bcryptjs/jose?** Both `lib/password.ts` (scrypt) and `lib/auth.ts` (HMAC-signed cookie) are built entirely on Node's built-in `crypto` module. This was a deliberate choice while building this on a sandbox with no npm registry access — it means the auth system works with zero new dependencies beyond what was already in `package.json`. Both files are small and self-contained; swap either for `bcryptjs`/`jose` any time without touching any caller.

## Project structure

```
app/
  page.tsx                 Homepage (hero + CTA section)
  tierlist/page.tsx        /tierlist — full ranking, filters, search
  player/[username]/page.tsx  Player profile
  auth/page.tsx            /auth — combined login + register
  api/auth/register/route.ts  POST — create a PurePixz account
  api/auth/login/route.ts     POST — sign in
  layout.tsx, globals.css  Root layout, fonts, theme, ambient glow styles
components/                Navbar (session-aware), Footer, AmbientGlow,
                            HeroInteractive, TierlistClient, TierBadge,
                            KitIcon, PlayerAvatar, AuthTabs
config/kits.ts              Single source of truth for every kit (icon + name)
lib/
  db.ts                    Data access layer (test data ⇄ Turso, read/write clients)
  auth.ts                  Signed session cookie (issue / read / clear)
  auth-actions.ts          Server Action: logout()
  password.ts              Password hashing (scrypt)
  countries.ts             Country list for the register form
  rank.ts                  Shared, pure ranking/aggregation logic
  test-data.ts             Sample dataset (35 fictional players)
  tiers.ts                 Full tier system (HT1…LT5 incl. mid-tiers) and points
  types.ts, flags.ts
schema.sql                 Turso/libSQL schema — purepixz_accounts, puretiers_ranks,
                           purepixz_cosmetics — shared across the PurePixz ecosystem
```

## Adding or changing kits

Edit `config/kits.ts` only — add an entry with a `slug`, display `name`, and a Minecraft item texture `item` filename (icons are generated automatically from `https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.21.11/assets/minecraft/textures/item/<item>`). Every page (homepage selector, `/tierlist` tabs + multi-kit filter, profile badges) picks it up automatically.

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint
```
