'use client';

import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';

const DALILA_INSTAGRAM_URL = 'https://www.instagram.com/imlalifi';

export function Mission() {
  const { t } = useLanguage();

  return (
    <section id="mission" className="relative border-t border-line py-12 pb-16 lg:py-16 lg:pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <Reveal>
            <p className="kicker mb-6">{t('mission_kicker')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-8 font-display text-4xl uppercase leading-[1.02] text-ink sm:text-5xl lg:text-[3.25rem]">
              {t('mission_title')}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-12 max-w-xl text-base leading-relaxed text-muted lg:text-lg">{t('mission_body')}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <figure className="relative border-l-2 border-ruby pl-8">
              <blockquote className="font-serif text-3xl font-medium italic leading-[1.2] text-ink sm:text-4xl">
                “{t('mission_quote')}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-subtle">{t('mission_quoteAttribution')}</figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <a
            href={DALILA_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dalila, Instagram"
            className="group relative block aspect-[4/5] w-full"
          >
            <div className="portrait-cut absolute inset-0 overflow-hidden bg-ink">
              <Image
                src="/dalila.jpg"
                alt="Dalila, fondatrice et host de The Routine"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
              />

            </div>

            <div className="absolute -bottom-6 left-6 right-0 flex items-center justify-between bg-ruby px-6 py-5 text-paper lg:-left-10 lg:right-10">
              <div>
                <span className="block font-display text-2xl uppercase tracking-wide">Dalila</span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em]">Founder &amp; Host</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em]">
                <Instagram className="h-4 w-4" />
                @imlalifi
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
