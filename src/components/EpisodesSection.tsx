'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { EpisodeCard } from './EpisodeCard';
import { ArrowRight } from 'lucide-react';

const YOUTUBE_URL = 'https://www.youtube.com/@TheRoutinePodcast';
import type { Episode } from '@/lib/types';

const INITIAL_COUNT = 3;

export function EpisodesSection() {
  const { t } = useLanguage();
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [expanded, setExpanded] = useState(false);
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
        if (!data.episodes || !data.episodes.length) throw new Error('empty');
        setEpisodes(data.episodes);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = expanded ? episodes : episodes.slice(0, INITIAL_COUNT);
  const canToggle = episodes.length > INITIAL_COUNT;

  const handleToggle = () => {
    if (expanded) {
      setExpanded(false);
      document.getElementById('episodes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setExpanded(true);
    }
  };

  return (
    <section id="episodes" className="relative py-12 lg:py-16">
      {/* Ruby band behind the header and the top half of the cards */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[25rem] bg-ruby lg:h-[24rem]" />
      <div className="relative mx-auto max-w-7xl px-6 text-paper lg:px-10">
        <Reveal>
          <p className="kicker kicker-on-ruby mb-5">{t('episodes_kicker')}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-paper/30 pb-6">
            <h2 className="font-display text-5xl uppercase leading-[0.95] text-paper sm:text-6xl lg:text-7xl">
              {t('episodes_latest')}
            </h2>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-b border-paper pb-1 text-sm font-semibold uppercase tracking-[0.15em] text-paper"
            >
              {t('episodes_viewAll')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {status === 'loading' && (
          <div className="grid grid-cols-1 gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-xl bg-paper">
                <div className="aspect-video animate-pulse bg-line" />
                <div className="h-56" />
              </div>
            ))}
          </div>
        )}

        {status === 'error' && <p className="text-paper">{t('episodes_error')}</p>}

        {status === 'ready' && (
          <>
            <motion.div layout className="grid grid-cols-1 gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence initial={false}>
                {visible.map((episode, i) => (
                  <motion.div
                    key={episode.id}
                    layout
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <EpisodeCard episode={episode} delay={i < INITIAL_COUNT ? i * 0.12 : 0} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {canToggle && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={handleToggle}
                  className="btn btn-secondary"
                >
                  {expanded ? t('episodes_loadLess') : t('episodes_loadMore')}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
