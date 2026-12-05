import Image from 'next/image';
import { KIT_ICON_URLS } from '@/config/kits';

export default function KitIcon({
  slug,
  name,
  size = 24,
  className = '',
}: {
  slug: string;
  name: string;
  size?: number;
  className?: string;
}) {
  const src = KIT_ICON_URLS[slug];
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      unoptimized
      className={`pixelated object-contain ${className}`}
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
