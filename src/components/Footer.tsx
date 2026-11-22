'use client';

import { Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { COACHING_URL } from '@/lib/site';
import { SpotifyIcon, TikTokIcon } from './BrandIcons';

const YOUTUBE_URL = 'https://www.youtube.com/@TheRoutinePodcast';

const SOCIALS = [
  { key: 'youtube', label: 'YouTube', Icon: Youtube, href: YOUTUBE_URL },
  { key: 'instagram', label: 'Instagram', Icon: Instagram, href: 'https://www.instagram.com/the.routineofficial' },
  { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon, href: 'https://www.tiktok.com/@the.routineofficial' },
  { key: 'spotify', label: 'Spotify', Icon: SpotifyIcon, href: 'https://open.spotify.com/show/6QOM8tcviz4zyqITwOarqo?si=vq6QR8ThSfO99EXFe8tlaA' }
] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="footer" className="border-t border-line py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl uppercase tracking-wide text-grey-950">
              THE <span className="text-red">ROUTINE</span>
            </p>
            <p className="mt-2 text-sm text-grey-400">{t('footer_tagline')}</p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ key, label, Icon, href }) => (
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

        <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-grey-400">
            &copy; {new Date().getFullYear()} The Routine. {t('footer_rights')}
          </p>
          <nav className="text-sm text-grey-600">
            <a href={COACHING_URL} className="transition-colors duration-200 hover:text-grey-950">
              {t('nav_coaching')}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
