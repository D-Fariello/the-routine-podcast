'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import { LANGS } from '@/i18n/translations';

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center gap-0.5 font-sans text-xs font-semibold tracking-wide"
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-current={active}
            className={[
              'rounded px-1.5 py-1 uppercase transition-colors duration-200',
              active
                ? 'text-ruby'
                : dark
                  ? 'text-muted hover:text-ink'
                  : 'text-muted hover:text-ink'
            ].join(' ')}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
