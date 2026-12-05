import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Minimal config: no R2 bucket is set up for incremental/ISR caching yet, so
// we use the adapter's in-memory defaults. Revisit if the site later needs
// on-demand revalidation across multiple Worker instances.
export default defineCloudflareConfig();
