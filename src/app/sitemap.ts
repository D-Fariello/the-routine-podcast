import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Static either way; required explicitly by the Cloudflare static export.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/partenariats`, changeFrequency: 'monthly', priority: 0.7 }
  ];
}
