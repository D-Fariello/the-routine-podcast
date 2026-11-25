import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Static either way; required explicitly by the Cloudflare static export.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`
  };
}
