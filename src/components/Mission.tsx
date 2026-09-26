'use client';

import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';

const DALILA_INSTAGRAM_URL = 'https://www.instagram.com/imlalifi';

export function Mission() {
  const { t } = useLanguage();

  return (
    <section id="mission" className="relative border-t border-line py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <Reveal>
            <p className="kicker mb-6">{t('mission_kicker')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-8 font-display text-3xl uppercase leading-[1.1] text-grey-950 sm:text-4xl lg:text-5xl">
              {t('mission_title')}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-10 max-w-xl text-base leading-relaxed text-grey-600 lg:text-lg">{t('mission_body')}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="border-l-2 border-red pl-6">
              <p className="font-display text-xl uppercase leading-snug text-grey-950 sm:text-2xl">
                “{t('mission_quote')}”
              </p>
              <cite className="mt-4 block text-sm not-italic text-grey-400">{t('mission_quoteAttribution')}</cite>
            </blockquote>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <a
            href={DALILA_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dalila, Instagram"
            className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[32px] border border-line bg-ivory-50 shadow-soft"
          >
            <Image
              src="/dalila.jpg"
              alt="Dalila, fondatrice et host de The Routine"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10 transition-colors duration-400 group-hover:from-black/80 group-hover:via-black/20" />
            <div className="grain-overlay !absolute" />

            <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                <Instagram className="h-6 w-6" />
              </span>
            </span>

            <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-5 py-4 backdrop-blur-md">
              <div>
                <span className="block font-display text-sm uppercase tracking-wide text-white">Dalila</span>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">Founder &amp; Host</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-red" />
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
