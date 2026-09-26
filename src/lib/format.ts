import type { Lang } from './types';
import { LOCALE_MAP } from '@/i18n/translations';

export function formatDuration(seconds: number | null): string | null {
  if (seconds === null || !isFinite(seconds) || seconds < 0) return null;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatDate(iso: string, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(LOCALE_MAP[lang], {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function truncate(str: string, len: number): string {
  if (!str) return '';
  const trimmed = str.trim();
  if (trimmed.length <= len) return trimmed;
  return trimmed.slice(0, len).replace(/\s+\S*$/, '') + '…';
}
