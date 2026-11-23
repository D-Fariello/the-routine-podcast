'use client';

import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { COACHING_URL } from '@/lib/site';
import { Reveal } from './Reveal';

/** Bridge to the coaching site, shown at the end of the home page. */
export function CoachingBridge() {
  const { t } = useLanguage();

  return (
    <section className="relative border-t border-line py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-line bg-white p-8 shadow-softer sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div>
              <h2 className="font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">
                {t('coach_titleStart')} <span className="text-ruby">{t('coach_titleAccent')}</span>
              </h2>
              <p className="mt-4 font-serif text-2xl italic text-muted">{t('coach_text')}</p>
            </div>
            <a href={COACHING_URL} className="btn btn-primary shrink-0">
              {t('coach_cta')}
              <ArrowRight className="btn-arrow" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
