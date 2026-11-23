import { GUESTS } from './guests';
import { EPISODE_ARCHIVE } from './episodeArchive';
import type { Episode } from './types';

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/**
 * Splits a YouTube title into a display title and the guest's name.
 * 1. "… avec Margaret Bruno" (optionally followed by "- Épisode 3") → guest from the title.
 * 2. Otherwise, a known guest (name or Instagram handle) mentioned in the title/description.
 */
export function episodeMeta(episode: Episode): { title: string; guest: string | null } {
  const avec = episode.title.match(/^(.*?)\s+avec\s+(.+?)(\s*[-–]\s*[ÉE]pisode\s*\d+)?\s*$/i);
  if (avec) {
    return { title: `${avec[1]}${avec[3] ?? ''}`.trim(), guest: avec[2].trim() };
  }

  const haystack = normalize(`${episode.title} ${episode.description}`);
  const known = GUESTS.find(
    (g) => haystack.includes(normalize(g.name)) || haystack.includes(`@${g.handle.toLowerCase()}`)
  );
  return { title: episode.title.trim(), guest: known?.name ?? EPISODE_ARCHIVE[episode.id]?.guest ?? null };
}
