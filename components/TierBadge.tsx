import { getTier } from '@/lib/tiers';

export default function TierBadge({ tier, size = 'md' }: { tier: string; size?: 'sm' | 'md' }) {
  const def = getTier(tier);
  return (
    <span
      className={`tier-badge ${def.className} ${size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : ''}`}
      title={def.label}
    >
      {def.code}
    </span>
  );
}
