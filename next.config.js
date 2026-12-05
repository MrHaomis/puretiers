const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare');
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Next's CLIENT-SIDE router cache (separate from the server's static
    // page cache, which `dynamic = 'force-dynamic'` already disables) by
    // default still keeps a dynamic page's last rendered result around
    // for ~30s and reuses it for soft navigations (<Link>, including its
    // own eager prefetch) instead of re-rendering. If that one cached
    // result happened to be a transient failure — e.g. a Turso request
    // that failed even after lib/db.ts's retry — every click reuses the
    // SAME cached error instead of trying again, which is exactly what
    // made "Request a Test" (always in the sticky navbar, so Next
    // prefetches it on nearly every page load) fail far more often and
    // more persistently than any other page. Setting this to 0 makes a
    // dynamic page always re-render fresh on every navigation, so a
    // one-off failure can never get stuck and replayed.
    staleTimes: {
      dynamic: 0,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'mc-heads.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ccvaults.com',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
