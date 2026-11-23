'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { COACHING_URL } from '@/lib/site';
import { LanguageSwitcher } from './LanguageSwitcher';

import { YOUTUBE_URL } from '@/lib/links';

// Absolute anchors ("/#...") so the menu also works from other pages.
const NAV_ITEMS = [
  { key: 'nav_home', href: '/#top' },
  { key: 'nav_episodes', href: '/#episodes' },
  { key: 'nav_guests', href: '/#guests' },
  { key: 'nav_about', href: '/#mission' },
  { key: 'nav_partners', href: '/partenariats' },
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
        'bg-paper border-b',
        scrolled ? 'border-line shadow-softer' : 'border-transparent'
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="font-display text-xl tracking-wide text-ink">
          THE <span className="text-ruby">ROUTINE</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted xl:gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.key} href={item.href} className="transition-colors duration-200 hover:text-ruby">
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
            className="btn btn-primary btn-sm"
          >
            {t('nav_listenNow')}
            <ArrowRight className="btn-arrow" />
          </a>
        </div>

        <button
          type="button"
          className="flex items-center justify-center text-ink lg:hidden"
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
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-line/70 py-3.5 font-display text-2xl uppercase tracking-wide text-ink transition-colors hover:text-ruby"
                >
                  {t(item.key)}
                </a>
              ))}
              <div className="mt-6 flex items-center justify-between">
                <LanguageSwitcher dark />
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {t('nav_listenNow')}
                  <ArrowRight className="btn-arrow" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
