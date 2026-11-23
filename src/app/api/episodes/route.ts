import { NextResponse } from 'next/server';
import type { Episode, EpisodesResponse } from '@/lib/types';
import { EPISODE_ARCHIVE } from '@/lib/episodeArchive';

// Resolved once from the @TheRoutinePodcast handle (channels.list?forHandle=...)
// and stable for the life of the channel, so it's kept as a constant instead
// of being re-resolved on every request.
const CHANNEL_ID = 'UC0LJKJvseZXcp-PMzcDSJcg';
// A channel's "uploads" playlist ID is always its channel ID with the "UC"
// prefix swapped for "UU" — a long-standing, stable YouTube convention.
const UPLOADS_PLAYLIST_ID = 'UU' + CHANNEL_ID.slice(2);
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
// YouTube extended Shorts from 60s to 180s (3 min) a while back — using the
// old 60s cutoff let several real Shorts slip through as "episodes".
const SHORTS_MAX_SECONDS = 180;
const ONE_HOUR = 3600;
// This channel posts Shorts far more often than full episodes, so the real
// episodes can easily fall outside even a large "most recent uploads"
// window. We page through the uploads playlist (cheap: 1 quota unit per
// page) until we've collected a healthy number of non-Shorts videos.
const TARGET_EPISODE_COUNT = 24;
const MAX_PAGES = 10;
// The no-API-key scrape fetches each candidate's own watch page to get its
// real description (needed for guest extraction) and its exact publish date
// (the playlist page has no dates) — capped to keep the burst of requests
// per cache refresh (once/hour) reasonable.
const SCRAPE_DESCRIPTION_LIMIT = TARGET_EPISODE_COUNT;

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
  Cookie: 'CONSENT=YES+1; SOCS=CAI',
  // Without this, YouTube auto-translates titles to the server's locale
  // (e.g. English on Netlify); the episodes are published in French.
  'Accept-Language': 'fr-FR,fr;q=0.9'
};

function isShortUrl(url: string): boolean {
  return /\/shorts\//.test(url);
}

// In-memory cache — survives across warm invocations of the same
// serverless function instance, on top of the HTTP Cache-Control below.
let cache: { data: EpisodesResponse; expiresAt: number } | null = null;

export async function GET() {
  if (cache && cache.expiresAt > Date.now()) {
    return jsonResponse(cache.data);
  }

  let data: EpisodesResponse;
  const apiKey = process.env.YOUTUBE_API_KEY;

  try {
    if (!apiKey) throw new Error('YOUTUBE_API_KEY not configured');
    const episodes = await fetchFromDataApi(apiKey);
    data = { episodes, source: 'youtube-data-api', updatedAt: new Date().toISOString() };
  } catch (err) {
    console.warn('YouTube Data API unavailable, trying uploads-playlist scrape:', (err as Error).message);
    try {
      const episodes = await fetchFromPlaylistScrape();
      data = { episodes, source: 'playlist-scrape', updatedAt: new Date().toISOString() };
    } catch (scrapeErr) {
      console.warn('Playlist scrape unavailable, falling back to RSS feed:', (scrapeErr as Error).message);
      try {
        const episodes = await fetchFromRss();
        data = { episodes, source: 'rss-fallback', updatedAt: new Date().toISOString() };
      } catch (rssErr) {
        return NextResponse.json({ error: (rssErr as Error).message }, { status: 502 });
      }
    }
  }

  data = { ...data, episodes: data.episodes.map(withArchivedDate) };
  cache = { data, expiresAt: Date.now() + ONE_HOUR * 1000 };
  return jsonResponse(data);
}

/** Exact date from the archive when the live source only had an approximate one. */
function withArchivedDate(episode: Episode): Episode {
  const known = EPISODE_ARCHIVE[episode.id];
  if (!known || episode.dateIsApproximate === false) return episode;
  if (episode.dateIsApproximate || !episode.publishedAt) {
    return { ...episode, publishedAt: known.publishedAt, dateIsApproximate: false };
  }
  return episode;
}

function jsonResponse(data: EpisodesResponse) {
  return NextResponse.json(data, {
    headers: { 'Cache-Control': `public, max-age=${ONE_HOUR}, s-maxage=${ONE_HOUR}` }
  });
}

/* -------------------------------------------------------------------------
   Tier 1 — YouTube Data API v3 (requires YOUTUBE_API_KEY)
------------------------------------------------------------------------- */

interface PlaylistItem {
  videoId: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
}

async function fetchFromDataApi(apiKey: string): Promise<Episode[]> {
  const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${apiKey}`;
  const channelRes = await fetch(channelUrl, { next: { revalidate: ONE_HOUR } });
  if (!channelRes.ok) throw new Error(`channels.list failed: ${channelRes.status}`);
  const channelJson = await channelRes.json();
  const uploadsPlaylistId = channelJson.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsPlaylistId) throw new Error('Could not resolve uploads playlist');

  const collected: Episode[] = [];
  let pageToken: string | undefined;
  let pagesScanned = 0;
  let sawAnyItems = false;

  while (pagesScanned < MAX_PAGES && collected.length < TARGET_EPISODE_COUNT) {
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'snippet');
    playlistUrl.searchParams.set('maxResults', '50');
    playlistUrl.searchParams.set('playlistId', uploadsPlaylistId);
    playlistUrl.searchParams.set('key', apiKey);
    if (pageToken) playlistUrl.searchParams.set('pageToken', pageToken);

    const playlistRes = await fetch(playlistUrl.toString(), { next: { revalidate: ONE_HOUR } });
    if (!playlistRes.ok) throw new Error(`playlistItems.list failed: ${playlistRes.status}`);
    const playlistJson = await playlistRes.json();
    pagesScanned++;

    const items: PlaylistItem[] = (playlistJson.items ?? [])
      .map((item: any): PlaylistItem | null => {
        const videoId = item.snippet?.resourceId?.videoId;
        if (!videoId) return null;
        const thumb =
          item.snippet?.thumbnails?.maxres?.url ||
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        return {
          videoId,
          title: item.snippet?.title ?? '',
          description: item.snippet?.description ?? '',
          thumbnail: thumb,
          publishedAt: item.snippet?.publishedAt ?? new Date().toISOString()
        };
      })
      .filter((i: PlaylistItem | null): i is PlaylistItem => i !== null);

    if (items.length) {
      sawAnyItems = true;
      const ids = items.map((i) => i.videoId).join(',');
      const videosUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${ids}&key=${apiKey}`;
      const videosRes = await fetch(videosUrl, { next: { revalidate: ONE_HOUR } });
      if (!videosRes.ok) throw new Error(`videos.list failed: ${videosRes.status}`);
      const videosJson = await videosRes.json();

      const detailsById = new Map<string, { durationSeconds: number | null; views: number }>();
      for (const v of videosJson.items ?? []) {
        detailsById.set(v.id, {
          durationSeconds: parseIsoDuration(v.contentDetails?.duration),
          views: v.statistics?.viewCount ? parseInt(v.statistics.viewCount, 10) : 0
        });
      }

      for (const item of items) {
        const details = detailsById.get(item.videoId);
        const durationSeconds = details?.durationSeconds ?? null;
        // Exclude Shorts: the Data API never returns a /shorts/ URL for
        // playlist items, so duration is the only signal available here.
        if (durationSeconds !== null && durationSeconds <= SHORTS_MAX_SECONDS) continue;

        collected.push({
          id: item.videoId,
          title: item.title,
          description: item.description,
          thumbnail: item.thumbnail,
          publishedAt: item.publishedAt,
          url: `https://www.youtube.com/watch?v=${item.videoId}`,
          durationSeconds,
          views: details?.views ?? 0
        });

        if (collected.length >= TARGET_EPISODE_COUNT) break;
      }
    }

    pageToken = playlistJson.nextPageToken;
    if (!pageToken) break;
  }

  if (!sawAnyItems) throw new Error('No videos returned by playlistItems.list');
  return collected;
}

function parseIsoDuration(iso: string | undefined): number | null {
  if (!iso) return null;
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return null;
  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);
  return hours * 3600 + minutes * 60 + seconds;
}

/* -------------------------------------------------------------------------
   Tier 2 — uploads-playlist page scrape (no API key required)

   Reads the channel's public "uploads" playlist page (the same one at
   youtube.com/playlist?list=UU...), which returns dozens of real videos in
   a single request — far deeper than the 15-item RSS window — by parsing
   the ytInitialData JSON YouTube embeds in the page itself. This is real
   YouTube data, just fetched by reading a public page instead of calling
   the official Data API. It's inherently less stable than the official API
   (YouTube can change this markup without notice) — if it ever breaks, the
   code below fails safely and falls through to the RSS tier rather than
   crashing or showing anything invented.
------------------------------------------------------------------------- */

interface ScrapedCandidate {
  id: string;
  title: string;
  thumbnail: string;
  durationSeconds: number | null;
  publishedAt: string;
  dateIsApproximate: boolean;
  views: number;
}

async function fetchFromPlaylistScrape(): Promise<Episode[]> {
  const url = `https://www.youtube.com/playlist?list=${UPLOADS_PLAYLIST_ID}`;
  const res = await fetch(url, { headers: BROWSER_HEADERS, next: { revalidate: ONE_HOUR } });
  if (!res.ok) throw new Error(`uploads playlist page request failed: ${res.status}`);
  const html = await res.text();

  const match = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
  if (!match) throw new Error('Could not find ytInitialData on the uploads playlist page');

  let data: unknown;
  try {
    data = JSON.parse(match[1]);
  } catch {
    throw new Error('Could not parse ytInitialData on the uploads playlist page');
  }

  const candidates = extractLockupVideos(data).filter(
    (c) => c.durationSeconds === null || c.durationSeconds > SHORTS_MAX_SECONDS
  );
  if (!candidates.length) throw new Error('No non-Shorts videos found on the uploads playlist page');

  const selected = candidates.slice(0, TARGET_EPISODE_COUNT);
  const toEnrich = selected.slice(0, SCRAPE_DESCRIPTION_LIMIT);
  const rest = selected.slice(SCRAPE_DESCRIPTION_LIMIT);

  const enriched = await Promise.all(
    toEnrich.map(async (c) => {
      const details = await fetchVideoDetails(c.id);
      return details.publishedAt
        ? { ...c, description: details.description, publishedAt: details.publishedAt, dateIsApproximate: false }
        : { ...c, description: details.description };
    })
  );

  return [...enriched, ...rest.map((c) => ({ ...c, description: '' }))].map((c) => ({
    id: c.id,
    title: c.title,
    description: c.description,
    thumbnail: c.thumbnail,
    publishedAt: c.publishedAt,
    url: `https://www.youtube.com/watch?v=${c.id}`,
    durationSeconds: c.durationSeconds,
    views: c.views,
    dateIsApproximate: c.dateIsApproximate
  }));
}

function extractLockupVideos(root: unknown): ScrapedCandidate[] {
  const results: ScrapedCandidate[] = [];
  const seen = new Set<string>();

  function walk(node: unknown) {
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    if (node && typeof node === 'object') {
      const obj = node as Record<string, unknown>;
      if (obj.lockupViewModel) {
        const id = (obj.lockupViewModel as any)?.contentId;
        if (id && typeof id === 'string' && !seen.has(id)) {
          seen.add(id);
          const candidate = parseLockup(obj.lockupViewModel);
          if (candidate) results.push(candidate);
        }
      }
      for (const value of Object.values(obj)) walk(value);
    }
  }

  walk(root);
  return results;
}

function parseLockup(lv: any): ScrapedCandidate | null {
  const id = lv?.contentId;
  if (!id || typeof id !== 'string') return null;

  let title = '';
  try {
    title = lv.metadata.lockupMetadataViewModel.title.content ?? '';
  } catch {
    /* no title available */
  }

  let thumbnail = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  try {
    const sources = lv.contentImage.thumbnailViewModel.image.sources;
    if (Array.isArray(sources) && sources.length) {
      thumbnail = sources[sources.length - 1].url;
    }
  } catch {
    /* fall back to the default thumbnail URL above */
  }

  let durationSeconds: number | null = null;
  try {
    const overlays = lv.contentImage.thumbnailViewModel.overlays ?? [];
    for (const overlay of overlays) {
      const badges = overlay?.thumbnailBottomOverlayViewModel?.badges ?? [];
      for (const badge of badges) {
        const text = badge?.thumbnailBadgeViewModel?.text;
        if (text) {
          const parsed = parseDurationText(text);
          if (parsed !== null) durationSeconds = parsed;
        }
      }
    }
  } catch {
    /* no duration badge found — treated as unknown, never as a Short */
  }

  let publishedAt = new Date().toISOString();
  let dateIsApproximate = true;
  let views = 0;
  try {
    const rows = lv.metadata.lockupMetadataViewModel.metadata.contentMetadataViewModel.metadataRows ?? [];
    for (const row of rows) {
      for (const part of row.metadataParts ?? []) {
        const text = part?.text?.content;
        if (!text) continue;
        const relative = parseRelativeTime(text);
        if (relative) {
          publishedAt = relative;
          dateIsApproximate = true;
        }
        const viewMatch = text.match(/^([\d,.\s ]+)\s*(views?|vues?)/i);
        if (viewMatch) views = parseInt(viewMatch[1].replace(/[^\d]/g, ''), 10) || 0;
      }
    }
  } catch {
    /* no date/views metadata found */
  }

  return { id, title, thumbnail, durationSeconds, publishedAt, dateIsApproximate, views };
}

function parseDurationText(text: string): number | null {
  const parts = text.trim().split(':');
  if (!parts.length || parts.some((p) => !/^\d+$/.test(p))) return null;
  const nums = parts.map((p) => parseInt(p, 10));
  if (nums.length === 3) return nums[0] * 3600 + nums[1] * 60 + nums[2];
  if (nums.length === 2) return nums[0] * 60 + nums[1];
  return null;
}

const MS_PER_UNIT: Record<string, number> = {
  second: 1000,
  seconde: 1000,
  minute: 60000,
  hour: 3600000,
  heure: 3600000,
  day: 86400000,
  jour: 86400000,
  week: 7 * 86400000,
  semaine: 7 * 86400000,
  month: 30 * 86400000,
  mois: 30 * 86400000,
  year: 365 * 86400000,
  an: 365 * 86400000,
  année: 365 * 86400000
};

function parseRelativeTime(text: string): string | null {
  // English: "2 months ago" — French: "il y a 2 mois"
  const en = text.match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/i);
  const fr = text.match(/il y a\s+(\d+)\s+(seconde|minute|heure|jour|semaine|mois|an|année)s?/i);
  const match = en ?? fr;
  if (!match) return null;
  const amount = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();
  const ms = Date.now() - amount * (MS_PER_UNIT[unit] ?? 0);
  return new Date(ms).toISOString();
}

/** Reads a video's own watch page for its full description and exact publish date. */
async function fetchVideoDetails(videoId: string): Promise<{ description: string; publishedAt: string | null }> {
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      headers: BROWSER_HEADERS,
      next: { revalidate: ONE_HOUR }
    });
    if (!res.ok) return { description: '', publishedAt: null };
    const html = await res.text();

    let description = '';
    const descMatch = html.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
    if (descMatch) {
      try {
        description = JSON.parse(`"${descMatch[1]}"`);
      } catch {
        /* keep empty description */
      }
    }

    const dateMatch = html.match(/"publishDate":"([^"]+)"/) ?? html.match(/"uploadDate":"([^"]+)"/);
    const parsed = dateMatch ? new Date(dateMatch[1]) : null;
    const publishedAt = parsed && !isNaN(parsed.getTime()) ? parsed.toISOString() : null;

    return { description, publishedAt };
  } catch {
    return { description: '', publishedAt: null };
  }
}

/* -------------------------------------------------------------------------
   Tier 3 — RSS fallback (no API key required, last resort: only the 15
   most recent uploads, no duration data)
------------------------------------------------------------------------- */

async function fetchFromRss(): Promise<Episode[]> {
  const res = await fetch(RSS_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TheRoutinePodcastSite/1.0)' },
    next: { revalidate: ONE_HOUR }
  });
  if (!res.ok) throw new Error(`RSS feed request failed: ${res.status}`);
  const xml = await res.text();
  return parseFeed(xml);
}

function decodeEntities(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

interface FeedEntry {
  episode: Episode;
  isShort: boolean;
}

function parseFeed(xml: string): Episode[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];

  return entries
    .map((entry): FeedEntry | null => {
      const get = (re: RegExp) => {
        const m = entry.match(re);
        return m ? decodeEntities(m[1].trim()) : '';
      };

      const videoId = get(/<yt:videoId>([\s\S]*?)<\/yt:videoId>/);
      if (!videoId) return null;

      const title = get(/<title>([\s\S]*?)<\/title>/);
      const publishedAt = get(/<published>([\s\S]*?)<\/published>/);
      const description = get(/<media:description>([\s\S]*?)<\/media:description>/);
      const thumbMatch = entry.match(/<media:thumbnail url="([^"]*)"/);
      const viewsMatch = entry.match(/<media:statistics views="(\d+)"/);
      const linkMatch = entry.match(/<link rel="alternate" href="([^"]*)"/);
      const link = linkMatch ? decodeEntities(linkMatch[1]) : `https://www.youtube.com/watch?v=${videoId}`;

      return {
        episode: {
          id: videoId,
          title,
          description,
          thumbnail: thumbMatch ? thumbMatch[1] : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          publishedAt,
          url: `https://www.youtube.com/watch?v=${videoId}`,
          durationSeconds: null,
          views: viewsMatch ? parseInt(viewsMatch[1], 10) : 0
        },
        isShort: isShortUrl(link)
      };
    })
    .filter((e): e is FeedEntry => e !== null)
    .filter((e) => !e.isShort)
    .map((e) => e.episode);
}
