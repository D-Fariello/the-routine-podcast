'use client';

import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { formatDate, formatDuration } from '@/lib/format';
import { episodeMeta } from '@/lib/episodeMeta';
import { Reveal } from './Reveal';
import { SpotifyIcon } from './BrandIcons';
import type { Episode } from '@/lib/types';

const SPOTIFY_URL = 'https://open.spotify.com/show/6QOM8tcviz4zyqITwOarqo?si=vq6QR8ThSfO99EXFe8tlaA';

export function EpisodeCard({ episode, delay = 0 }: { episode: Episode; delay?: number }) {
  const { t, lang } = useLanguage();
  const duration = formatDuration(episode.durationSeconds);
  const { title, guest } = episodeMeta(episode);
  const altTitle = title.replace(/^[\s"“”«»]+|[\s"“”«»]+$/g, '').replace(/\s+/g, ' ');
  const thumbAlt = `${t('episodes_thumbAlt').replace('{title}', altTitle)}${guest ? ` ${t('episodes_with')} ${guest}` : ''}`;

  return (
    <Reveal delay={delay} y={32} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-paper shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover">
        {/* Original episode photo */}
        <a
          href={episode.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={episode.title}
          className="relative block aspect-video overflow-hidden bg-line"
        >
          <Image
            src={episode.thumbnail}
            alt={thumbAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {duration && (
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-medium tabular-nums text-paper">
              {duration}
            </span>
          )}
          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ruby text-paper shadow-lg">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </span>
        </a>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-clamp-2 font-display text-2xl uppercase leading-[1.1] tracking-wide text-ink">
            <a href={episode.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ruby">
              {title}
            </a>
          </h3>
          {guest && (
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-ruby">{guest}</p>
          )}
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-subtle">
            {formatDate(episode.publishedAt, lang)}
          </p>
          <p className="text-clamp-3 mt-3 text-sm leading-relaxed text-muted" style={{ whiteSpace: 'pre-line' }}>
            {episode.description}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-6">
            <a href={episode.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
              {t('episodes_watch')}
              <ArrowRight className="btn-arrow" />
            </a>
            <a
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:text-ruby"
            >
              <SpotifyIcon className="h-4 w-4" />
              {t('hero_listenOn')} Spotify
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
