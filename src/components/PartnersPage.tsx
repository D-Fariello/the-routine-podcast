'use client';

import { ArrowRight, Megaphone, Mic, Smartphone } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';
import { Reveal } from './Reveal';
import { AccentLast } from './Accent';
import { Field, NetlifyForm } from './FormFields';

/* ---------------------------------------------------------------------------
   AUDIENCE NUMBERS: replace each "[XX]" placeholder with the real value.
   Values are shown as typed (e.g. "12 000", "25-34 ans", "68 % / 32 %").
--------------------------------------------------------------------------- */
const STATS: { value: string; label: TranslationKey }[] = [
  { value: '[XX]', label: 'pt_stat_listens' },
  { value: '[XX]', label: 'pt_stat_youtube' },
  { value: '[XX]', label: 'pt_stat_instagram' },
  { value: '[XX] %', label: 'pt_stat_engagement' },
  { value: '[XX–XX]', label: 'pt_stat_age' },
  { value: '[XX] % / [XX] %', label: 'pt_stat_gender' },
  { value: '[Pays]', label: 'pt_stat_countries' },
  { value: '[XX]', label: 'pt_stat_episodes' }
];

const FORMATS = [
  { Icon: Mic, title: 'pt_f1_title', text: 'pt_f1_text', value: 'sponsored-episode' },
  { Icon: Megaphone, title: 'pt_f2_title', text: 'pt_f2_text', value: 'mention' },
  { Icon: Smartphone, title: 'pt_f3_title', text: 'pt_f3_text', value: 'social' }
] as const;

export function PartnersPage() {
  const { t } = useLanguage();

  return (
    <>
      {/* Intro */}
      <section className="relative pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="kicker mb-6">{t('pt_kicker')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-5xl font-display text-5xl uppercase leading-[0.95] text-ink sm:text-7xl lg:text-8xl">
              <AccentLast text={t('pt_title')} />
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted lg:text-lg">{t('pt_intro')}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="btn btn-primary">
                {t('pt_ctaContact')}
                <ArrowRight className="btn-arrow" />
              </a>
              <a href="#formats" className="btn btn-secondary">
                {t('pt_ctaFormats')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The podcast */}
      <section className="border-t border-line py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker mb-5">{t('pt_about_kicker')}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">{t('pt_about_title')}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7 lg:pt-10">
            <p className="text-base leading-relaxed text-muted lg:text-lg">{t('pt_about_text')}</p>
          </Reveal>
        </div>
      </section>

      {/* Audience */}
      <section className="border-t border-line py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="kicker mb-5">{t('pt_audience_kicker')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-8 font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">{t('pt_audience_title')}</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={(i % 4) * 0.05} className="bg-white p-6 lg:p-8">
                <p className="font-display text-4xl leading-none text-ink lg:text-5xl">{s.value}</p>
                <p className="mt-3 text-sm text-muted">{t(s.label)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section id="formats" className="scroll-mt-20 border-t border-line py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="kicker mb-5">{t('pt_formats_kicker')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-8 font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">{t('pt_formats_title')}</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FORMATS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-xl bg-white p-7 shadow-card">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl uppercase leading-tight text-ink">{t(title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{t(text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-line py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker mb-5">{t('pt_contact_kicker')}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mb-5 font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">
                <AccentLast text={t('pt_contact_title')} />
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-base leading-relaxed text-muted lg:text-lg">{t('pt_contact_text')}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <NetlifyForm name="brands" submitLabel={t('pt_submit')}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t('form_name')} name="name" required autoComplete="name" />
                <Field label={t('pt_field_company')} name="company" required autoComplete="organization" />
                <Field label={t('form_email')} name="email" type="email" required autoComplete="email" />
                <Field label={t('pt_field_website')} name="website" type="url" autoComplete="url" />
              </div>
              <Field label={t('pt_field_format')} name="format" required>
                <option value="" disabled>
                  —
                </option>
                {FORMATS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {t(f.title)}
                  </option>
                ))}
                <option value="other">{t('pt_field_formatOther')}</option>
              </Field>
              <Field label={t('form_message')} name="message" multiline required />
            </NetlifyForm>
          </Reveal>
        </div>
      </section>
    </>
  );
}
