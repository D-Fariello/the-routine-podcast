'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { submitNetlifyForm, type FormName } from '@/lib/forms';

const INPUT =
  'w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-subtle transition-colors focus:border-ink focus:outline-none focus-visible:outline-none';

export function Field({
  label,
  name,
  type = 'text',
  required = false,
  multiline = false,
  autoComplete,
  children
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  autoComplete?: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const id = `f-${name}`;
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-sm font-medium text-ink">
        {label}
        {!required && <span className="ml-1 font-normal text-subtle">{t('form_optional')}</span>}
      </span>
      {children ? (
        <select id={id} name={name} required={required} className={INPUT} defaultValue="">
          {children}
        </select>
      ) : multiline ? (
        <textarea id={id} name={name} required={required} rows={5} className={`${INPUT} resize-y`} />
      ) : (
        <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} className={INPUT} />
      )}
    </label>
  );
}

/** Form wrapper: Netlify submission, honeypot, sending / success / error states. */
export function NetlifyForm({
  name,
  submitLabel,
  children
}: {
  name: FormName;
  submitLabel: string;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitNetlifyForm(name, e.currentTarget);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="flex items-start gap-4 rounded-xl border border-line bg-white p-6">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-ink" />
        <p className="text-base leading-relaxed text-ink">{t('form_success')}</p>
      </div>
    );
  }

  return (
    <form name={name} onSubmit={onSubmit} className="grid gap-5">
      <p className="hidden">
        <label>
          Ne pas remplir : <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      {children}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:cursor-wait">
          {status === 'sending' ? t('form_sending') : submitLabel}
          {status !== 'sending' && <ArrowRight className="btn-arrow" />}
        </button>
        {status === 'error' && (
          <p role="alert" className="text-sm font-medium text-ruby">
            {t('form_error')}
          </p>
        )}
      </div>
    </form>
  );
}
