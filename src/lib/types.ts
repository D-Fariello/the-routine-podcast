export type Lang = 'fr' | 'en' | 'it' | 'es';

export interface Episode {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  url: string;
  durationSeconds: number | null;
  views: number;
  /** True when publishedAt was derived from a relative-time label ("2 months ago") rather than an exact timestamp. */
  dateIsApproximate?: boolean;
}

export interface EpisodesResponse {
  episodes: Episode[];
  source: 'youtube-data-api' | 'playlist-scrape' | 'rss-fallback';
  updatedAt: string;
}
