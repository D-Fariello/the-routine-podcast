'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '@/lib/types';
import { translations, type TranslationKey } from './translations';

const STORAGE_KEY = 'trp_lang';
const DEFAULT_LANG: Lang = 'fr';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLang(value: string | null): value is Lang {
  return value === 'fr' || value === 'en' || value === 'it' || value === 'es';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always render the DEFAULT_LANG on the server and on first client paint
  // to avoid a hydration mismatch, then swap to the persisted choice.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) setLangState(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang;
    // Title/description translations belong to the home page only;
    // other pages keep their own metadata.
    if (window.location.pathname !== '/') return;
    const dict = translations[lang];
    document.title = dict.meta_title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', dict.meta_description);
  }, [lang, hydrated]);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const t = useMemo(() => {
    const dict = translations[lang];
    return (key: TranslationKey) => dict[key] ?? translations[DEFAULT_LANG][key] ?? key;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
