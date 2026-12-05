import type { Metadata } from 'next';
import { KITS } from '@/config/kits';
import { getAllRawRows, getAvailableCountries } from '@/lib/db';
import TierlistClient from '@/components/TierlistClient';

export const metadata: Metadata = {
  title: 'Tier List — PureTiers',
  description: 'The full PureTiers ranking across every Minecraft PvP kit.',
};

// Already implied by reading searchParams below, but made explicit so
// this never accidentally becomes static if that usage ever changes.
export const dynamic = 'force-dynamic';

export default async function TierlistPage({
  searchParams,
}: {
  searchParams: { kit?: string; search?: string };
}) {
  const [rows, countries] = await Promise.all([getAllRawRows(), getAvailableCountries()]);

  return (
    <TierlistClient
      kits={KITS}
      rows={rows}
      countries={countries}
      initialKit={searchParams.kit}
      initialSearch={searchParams.search}
    />
  );
}
