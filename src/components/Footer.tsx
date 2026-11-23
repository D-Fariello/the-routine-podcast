'use client';

import { Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { COACHING_URL } from '@/lib/site';
import { SpotifyIcon, TikTokIcon } from './BrandIcons';

import { INSTAGRAM_URL, SPOTIFY_URL, TIKTOK_URL, YOUTUBE_URL } from '@/lib/links';

const SOCIALS = [
  { key: 'youtube', label: 'YouTube', Icon: Youtube, href: YOUTUBE_URL },
  { key: 'instagram', label: 'Instagram', Icon: Instagram, href: INSTAGRAM_URL },
  { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon, href: TIKTOK_URL },
  { key: 'spotify', label: 'Spotify', Icon: SpotifyIcon, href: SPOTIFY_URL }
] as const;

const FOOTER_LINKS = [
  { key: 'nav_partners', href: '/partenariats' },
  { key: 'nav_becomeGuest', href: '/#devenir-invite' },
  { key: 'nav_coaching', href: COACHING_URL }
] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="footer" className="border-t border-line py-10 text-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-3xl uppercase tracking-wide text-ink">
              THE <span className="text-ruby">ROUTINE</span>
            </p>
            <p className="mt-3 font-serif text-xl italic text-muted">{t('footer_tagline')}</p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ key, label, Icon, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} The Routine. {t('footer_rights')}
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
            {FOOTER_LINKS.map((l) => (
              <a key={l.key} href={l.href} className="transition-colors duration-200 hover:text-ink">
                {t(l.key)}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
