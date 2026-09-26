'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { EpisodeCard } from './EpisodeCard';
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
    <section id="episodes" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="kicker mb-4">{t('episodes_kicker')}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-10 font-display text-4xl uppercase leading-tight text-grey-950 sm:text-5xl lg:text-6xl">
            {t('episodes_title')}
          </h2>
        </Reveal>

        {status === 'loading' && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl border border-line bg-ivory-50" />
            ))}
          </div>
        )}

        {status === 'error' && <p className="text-grey-600">{t('episodes_error')}</p>}

        {status === 'ready' && (
          <>
            <motion.div layout className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="rounded-full border border-line bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-grey-950 transition-all duration-300 hover:border-red hover:text-red"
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
