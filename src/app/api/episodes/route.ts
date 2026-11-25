import { NextResponse } from 'next/server';
import type { EpisodesResponse } from '@/lib/types';
import { loadEpisodes, EPISODES_CACHE_SECONDS } from '@/lib/episodesService';

// In-memory cache — survives across warm invocations of the same
// serverless function instance, on top of the HTTP Cache-Control below.
let cache: { data: EpisodesResponse; expiresAt: number } | null = null;

export async function GET() {
  if (cache && cache.expiresAt > Date.now()) {
    return jsonResponse(cache.data);
  }

  let data: EpisodesResponse;
  try {
    data = await loadEpisodes(process.env.YOUTUBE_API_KEY);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 502 });
  }

  cache = { data, expiresAt: Date.now() + EPISODES_CACHE_SECONDS * 1000 };
  return jsonResponse(data);
}

function jsonResponse(data: EpisodesResponse) {
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': `public, max-age=${EPISODES_CACHE_SECONDS}, s-maxage=${EPISODES_CACHE_SECONDS}`
    }
  });
}
