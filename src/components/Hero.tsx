'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Mic, Play, Youtube } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { formatDate, formatDuration } from '@/lib/format';
import { Reveal } from './Reveal';
import { SpotifyIcon, ApplePodcastsIcon } from './BrandIcons';
import type { Episode } from '@/lib/types';

const YOUTUBE_URL = 'https://www.youtube.com/@TheRoutinePodcast';

const PLATFORMS = [
  { key: 'spotify', label: 'Spotify', Icon: SpotifyIcon, href: 'https://open.spotify.com/show/6QOM8tcviz4zyqITwOarqo?si=vq6QR8ThSfO99EXFe8tlaA' },
  { key: 'apple', label: 'Apple Podcasts', Icon: ApplePodcastsIcon, href: 'https://podcasts.apple.com/us/podcast/the-routine-podcast/id1869926993' },
  { key: 'youtube', label: 'YouTube', Icon: Youtube, href: YOUTUBE_URL }
] as const;

export function Hero() {
  const { t, lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [latest, setLatest] = useState<Episode | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/episodes')
      .then((res) => {
        if (!res.ok) throw new Error(`status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (!data.episodes?.length) throw new Error('empty');
        setLatest(data.episodes[0]);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const duration = latest ? formatDuration(latest.durationSeconds) : null;

  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-28 lg:pb-14 lg:pt-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-red-glow blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-red-glow blur-[100px] opacity-60" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div>
          <Reveal>
            <p className="kicker mb-6">{t('hero_eyebrow')}</p>
          </Reveal>

          <h1 className="font-display uppercase leading-[0.95] text-grey-950">
            <Reveal delay={0.05}>
              <span className="block text-[15vw] sm:text-7xl lg:text-8xl">{t('hero_titleLine1')}</span>
            </Reveal>
            <Reveal delay={0.15}>
              <span className="block text-[15vw] sm:text-7xl lg:text-8xl">{t('hero_titleLine2')}</span>
            </Reveal>
            <Reveal delay={0.25}>
              <span className="block text-[15vw] text-red sm:text-7xl lg:text-8xl">{t('hero_titleLine3')}</span>
            </Reveal>
          </h1>

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-grey-600 lg:text-lg">{t('hero_subtitle')}</p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-red px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-dim"
              >
                {t('hero_ctaListen')}
              </a>
              <a
                href="#episodes"
                className="rounded-full border border-line bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-grey-950 transition-all duration-300 hover:border-grey-950/25 hover:bg-ivory-100"
              >
                {t('hero_ctaWatch')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-grey-400">{t('hero_listenOn')}</p>
              <div className="flex items-center gap-3">
                {PLATFORMS.map(({ key, label, Icon, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-grey-950 transition-all duration-300 hover:-translate-y-0.5 hover:border-red hover:text-red"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="relative">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -16, 0] }}
            transition={shouldReduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className={`relative mx-auto flex w-full max-w-md flex-col items-center justify-center gap-8 overflow-hidden rounded-[32px] border border-line bg-ivory-50 shadow-soft ${
              status === 'ready' && latest ? 'aspect-[4/3]' : 'aspect-square'
            }`}
          >
            {status === 'ready' && latest ? (
              <a
                href={latest.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group absolute inset-0 block"
                aria-label={latest.title}
              >
                <Image
                  src={latest.thumbnail}
                  alt={latest.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 448px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={() => setStatus('error')}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

                <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-red animate-pulse-ring" />
                    <span className="relative h-2 w-2 rounded-full bg-red" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                    {t('hero_latestEpisode')}
                  </span>
                </span>

                {duration && (
                  <span className="absolute right-5 top-5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
                    {duration}
                  </span>
                )}

                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red text-white shadow-lg shadow-red/40 transition-transform duration-300 group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                  </span>
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-white/60">
                    {formatDate(latest.publishedAt, lang)}
                  </p>
                  <p className="text-clamp-2 font-display text-xl uppercase leading-snug tracking-wide text-white">
                    {latest.title}
                  </p>
                </div>
              </a>
            ) : (
              <>
                <div className="pointer-events-none absolute inset-0 bg-red-glow opacity-100" />
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-red/40">
                  <span className="absolute inset-0 rounded-full border border-red/40 animate-pulse-ring" />
                  <Mic className="h-12 w-12 text-red" strokeWidth={1.5} />
                </div>
                <p className="relative font-display text-2xl uppercase tracking-wide text-grey-950">
                  THE <span className="text-red">ROUTINE</span>
                </p>
                <p className="relative text-xs uppercase tracking-[0.3em] text-grey-400">On Air</p>
              </>
            )}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
