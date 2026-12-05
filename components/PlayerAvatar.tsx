import Image from 'next/image';

export default function PlayerAvatar({
  username,
  size = 40,
  className = '',
}: {
  username: string;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`https://mc-heads.net/avatar/${encodeURIComponent(username)}/${size * 2}`}
      alt={username}
      width={size}
      height={size}
      unoptimized
      className={`rounded-lg border border-fg/10 ${className}`}
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
