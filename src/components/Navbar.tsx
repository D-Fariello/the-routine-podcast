'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { COACHING_URL } from '@/lib/site';
import { LanguageSwitcher } from './LanguageSwitcher';

const YOUTUBE_URL = 'https://www.youtube.com/@TheRoutinePodcast';

const NAV_ITEMS = [
  { key: 'nav_home', href: '#top' },
  { key: 'nav_episodes', href: '#episodes' },
  { key: 'nav_guests', href: '#guests' },
  { key: 'nav_about', href: '#mission' },
  { key: 'nav_contact', href: '#footer' },
  { key: 'nav_coaching', href: COACHING_URL }
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'bg-ivory/85 backdrop-blur-xl border-b border-line shadow-softer' : 'bg-ivory/50 backdrop-blur-md border-b border-transparent'
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="font-display text-lg tracking-wide">
          THE <span className="text-red">ROUTINE</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-grey-600 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.key} href={item.href} className="transition-colors duration-200 hover:text-grey-950">
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher dark />
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-dim hover:-translate-y-0.5"
          >
            {t('nav_listenNow')}
          </a>
        </div>

        <button
          type="button"
          className="flex items-center justify-center text-grey-950 lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-ivory/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base text-grey-700 transition-colors hover:text-grey-950"
                >
                  {t(item.key)}
                </a>
              ))}
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                <LanguageSwitcher dark />
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {t('nav_listenNow')}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
