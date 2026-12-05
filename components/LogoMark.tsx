import Image from 'next/image';

/** The PureTiers logo mark -- used in both the Navbar and Footer. */
export default function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <Image
      src="https://i.ibb.co/HL6zwvZZ/puretiers-smooth.png"
      alt="PureTiers"
      width={size}
      height={size}
      unoptimized
      className="shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
