'use client';

import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { formatDate, formatDuration } from '@/lib/format';
import { Reveal } from './Reveal';
import type { Episode } from '@/lib/types';

export function EpisodeCard({ episode, delay = 0 }: { episode: Episode; delay?: number }) {
  const { t, lang } = useLanguage();
  const duration = formatDuration(episode.durationSeconds);

  return (
    <Reveal delay={delay} y={32} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ivory-50 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-red/40 hover:shadow-[0_30px_60px_-20px_rgba(225,6,0,0.18)]">
        <a
          href={episode.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block aspect-video overflow-hidden bg-ivory-100"
          aria-label={episode.title}
        >
          <Image
            src={episode.thumbnail}
            alt={episode.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

          {duration && (
            <span className="absolute bottom-4 right-4 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
              {duration}
            </span>
          )}

          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red text-white shadow-lg shadow-red/40 transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            </span>
          </span>
        </a>

        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-grey-400">
            {formatDate(episode.publishedAt, lang)}
          </p>
          <h3 className="mb-2 font-display text-lg uppercase leading-snug tracking-wide text-grey-950">
            <a href={episode.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-red">
              {episode.title}
            </a>
          </h3>
          <p className="text-clamp-2 text-sm leading-relaxed text-grey-600" style={{ whiteSpace: 'pre-line' }}>
            {episode.description}
          </p>

          <a
            href={episode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-red transition-colors hover:text-red-dim"
          >
            {t('episodes_fullEpisode')}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
