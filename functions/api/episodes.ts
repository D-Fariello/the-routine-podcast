/**
 * Cloudflare Pages Function serving GET /api/episodes for the static-export
 * build (see scripts/build-cloudflare.sh). Same logic as the Next.js route in
 * src/app/api/episodes/route.ts, which is what runs on Netlify.
 *
 * Set YOUTUBE_API_KEY in the Pages project's settings to use the YouTube
 * Data API; without it the playlist scrape / RSS fallbacks are used.
 */
import { loadEpisodes, EPISODES_CACHE_SECONDS } from '../../src/lib/episodesService';

interface Env {
  YOUTUBE_API_KEY?: string;
}

interface Context {
  request: Request;
  env: Env;
  waitUntil(promise: Promise<unknown>): void;
}

export async function onRequestGet({ request, env, waitUntil }: Context): Promise<Response> {
  // Edge cache shared across requests in the same data center, so YouTube
  // is hit at most about once an hour per location.
  const cache = (caches as unknown as { default: Cache }).default;
  const cacheKey = new Request(new URL('/api/episodes', request.url).toString());
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const data = await loadEpisodes(env.YOUTUBE_API_KEY);
    const response = new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${EPISODES_CACHE_SECONDS}`
      }
    });
    waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 502 });
  }
}
