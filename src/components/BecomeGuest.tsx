'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Reveal';
import { AccentLast } from './Accent';
import { Field, NetlifyForm } from './FormFields';

const ACTIVITIES = [
  'gf_act_athlete',
  'gf_act_coach',
  'gf_act_health',
  'gf_act_mind',
  'gf_act_entrepreneur',
  'gf_act_creator',
  'gf_act_artist',
  'gf_act_other'
] as const;

export function BecomeGuest() {
  const { t } = useLanguage();

  return (
    <section id="devenir-invite" className="relative scroll-mt-20 border-t border-line py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="kicker mb-5">{t('nav_becomeGuest')}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mb-5 font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl">
              <AccentLast text={t('gf_title')} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-base leading-relaxed text-muted lg:text-lg">{t('gf_text')}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <NetlifyForm name="guest" submitLabel={t('gf_submit')}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t('form_name')} name="name" required autoComplete="name" />
              <Field label={t('form_email')} name="email" type="email" required autoComplete="email" />
              <Field label={t('gf_field_social')} name="social" />
              <Field label={t('gf_field_activity')} name="activity">
                <option value="">{t('gf_act_placeholder')}</option>
                {ACTIVITIES.map((key) => (
                  <option key={key} value={key.replace('gf_act_', '')}>
                    {t(key)}
                  </option>
                ))}
              </Field>
            </div>
            <Field label={t('gf_field_story')} name="story" multiline required />
          </NetlifyForm>
        </Reveal>
      </div>
    </section>
  );
}
