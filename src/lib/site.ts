// Public address of this podcast site (metadata, canonical URL, sitemap,
// robots, structured data). Override with NEXT_PUBLIC_SITE_URL if needed.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://podcast.theroutineofficial.com'
).replace(/\/$/, '');

// The coaching site lives on the root domain.
export const COACHING_URL = 'https://theroutineofficial.com';
