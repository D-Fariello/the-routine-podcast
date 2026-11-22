'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { GuestCard } from './GuestCard';
import { AccentLast } from './Accent';
import { GUESTS } from '@/lib/guests';

const INITIAL_COUNT = 4;

export function GuestsSection() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? GUESTS : GUESTS.slice(0, INITIAL_COUNT);
  const canToggle = GUESTS.length > INITIAL_COUNT;

  const handleToggle = () => {
    if (expanded) {
      setExpanded(false);
      document.getElementById('guests')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setExpanded(true);
    }
  };

  return (
    <section id="guests" className="relative border-t border-line py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="kicker mb-5">{t('guests_kicker')}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-5 max-w-4xl font-display text-5xl uppercase leading-[0.95] text-ink sm:text-6xl">
            <AccentLast text={t('guests_title')} />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted lg:text-lg">{t('guests_subtitle')}</p>
        </Reveal>

        {GUESTS.length === 0 && <p className="text-muted">{t('guests_empty')}</p>}

        {GUESTS.length > 0 && (
          <>
            <motion.div layout className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatePresence initial={false}>
                {visible.map((guest, i) => (
                  <motion.div
                    key={guest.name}
                    layout
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <GuestCard guest={guest} delay={i < INITIAL_COUNT ? (i % 4) * 0.1 : 0} />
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
                  {expanded ? t('guests_loadLess') : t('guests_loadMore')}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
