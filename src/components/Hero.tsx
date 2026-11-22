'use client';

import Image from 'next/image';
import { ArrowRight, Play, Youtube } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SpotifyIcon, ApplePodcastsIcon } from './BrandIcons';

const YOUTUBE_URL = 'https://www.youtube.com/@TheRoutinePodcast';

const PLATFORMS = [
  { key: 'spotify', label: 'Spotify', Icon: SpotifyIcon, href: 'https://open.spotify.com/show/6QOM8tcviz4zyqITwOarqo?si=vq6QR8ThSfO99EXFe8tlaA' },
  { key: 'apple', label: 'Apple Podcasts', Icon: ApplePodcastsIcon, href: 'https://podcasts.apple.com/us/podcast/the-routine-podcast/id1869926993' },
  { key: 'youtube', label: 'YouTube', Icon: Youtube, href: YOUTUBE_URL }
] as const;

const HEADLINE = 'block text-[19vw] sm:text-8xl lg:text-[6.5rem] xl:text-[7.5rem]';

/** The Routine microphone, cut diagonally on its left edge. */
function MicPhoto({ className = '' }: { className?: string }) {
  return (
    <div className={`mic-cut overflow-hidden bg-ink ${className}`}>
      <Image
        src="/hero-mic.jpg"
        alt="Microphone The Routine dans le studio du podcast"
        fill
        priority
        sizes="(min-width: 1024px) 54vw, 100vw"
        className="object-cover object-[50%_82%]"
      />
    </div>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Desktop: microphone fills the right side at full height */}
      <MicPhoto className="absolute bottom-0 right-0 top-[69px] hidden w-[54%] lg:block" />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 lg:flex lg:min-h-[min(100svh,860px)] lg:items-center lg:px-10 lg:pb-12 lg:pt-32">
        <div className="relative z-10 lg:w-[46%]">
          <Reveal>
            <p className="kicker mb-8">{t('hero_eyebrow')}</p>
          </Reveal>

          <h1 className="font-display uppercase leading-[0.9] text-ink">
            <Reveal delay={0.05}>
              <span className={HEADLINE}>{t('hero_titleLine1')}</span>
            </Reveal>
            <Reveal delay={0.15}>
              <span className={HEADLINE}>{t('hero_titleLine2')}</span>
            </Reveal>
            <Reveal delay={0.25}>
              <span className={`${HEADLINE} text-ruby`}>{t('hero_titleLine3')}</span>
            </Reveal>
          </h1>

          <Reveal delay={0.35}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted lg:text-lg">{t('hero_subtitle')}</p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Play className="h-4 w-4" fill="currentColor" />
                {t('hero_ctaListen')}
                <ArrowRight className="btn-arrow" />
              </a>
              <a href="#episodes" className="btn btn-secondary">
                {t('hero_ctaWatch')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-10 flex items-center gap-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{t('hero_listenOn')}</p>
              <div className="flex items-center gap-3">
                {PLATFORMS.map(({ key, label, Icon, href }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ruby hover:bg-ruby hover:text-paper"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Mobile: microphone below the text */}
      <MicPhoto className="relative mt-10 aspect-[4/5] sm:aspect-[4/3] lg:hidden" />
    </section>
  );
}
