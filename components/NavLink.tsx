'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Thin client wrapper just for active-link detection (needs usePathname),
 *  so the rest of the Navbar can stay a server component (it reads the
 *  session directly via cookies()). */
export default function NavLink({
  href,
  children,
  prefetch,
}: {
  href: string;
  children: ReactNode;
  /** Pass `false` for links to fully-dynamic, DB-backed pages that sit in
   *  this navbar (so they're present -- and eligible for prefetch -- on
   *  every single page). Next's default prefetching fires a background
   *  RSC request for the link as soon as it's in the viewport, which for
   *  a `force-dynamic` page means an extra, redundant server render on
   *  top of whatever the user actually triggers by clicking. That extra
   *  background request racing the real navigation's request is exactly
   *  what made /testers ("Request a Test") fail on a soft client-side
   *  navigation while a hard reload of the same page always worked. */
  prefetch?: boolean;
}) {
  const pathname = usePathname();
  const active = href === '/' ? pathname === '/' : pathname?.startsWith(href);
  return (
    <Link href={href} prefetch={prefetch} className={`nav-link ${active ? 'active' : ''}`}>
      {children}
    </Link>
  );
}
