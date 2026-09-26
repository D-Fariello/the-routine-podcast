'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { GuestCard } from './GuestCard';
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
    <section id="guests" className="relative border-t border-line bg-ivory-100 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="kicker mb-4">{t('guests_kicker')}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-3 max-w-3xl font-display text-4xl uppercase leading-tight text-grey-950 sm:text-5xl">
            {t('guests_title')}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-10 max-w-xl text-grey-600">{t('guests_subtitle')}</p>
        </Reveal>

        {GUESTS.length === 0 && <p className="text-grey-600">{t('guests_empty')}</p>}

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
                  className="rounded-full border border-line bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-grey-950 transition-all duration-300 hover:border-red hover:text-red"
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
