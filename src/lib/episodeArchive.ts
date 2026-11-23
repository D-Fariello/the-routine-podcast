/**
 * Known episodes: exact YouTube publish dates and guest names.
 *
 * Used as a fallback when YouTube does not serve the individual video pages
 * to the hosting servers (which is when dates and descriptions go missing).
 * New episodes: add a line with the video ID (from the YouTube URL ?v=...),
 * the publish date, and the guest's name.
 */
export const EPISODE_ARCHIVE: Record<string, { publishedAt: string; guest?: string }> = {
  'JRq1uqH7a8I': { publishedAt: '2026-04-26T10:00:24Z', guest: 'Margaret Bruno' },
  'k9JlyBs1Lbk': { publishedAt: '2026-04-05T10:01:06Z', guest: 'Dinara Much' },
  '5aS6gWmIPwE': { publishedAt: '2026-03-15T11:00:07Z', guest: 'Norman' },
  'dcPkh-a2d0U': { publishedAt: '2026-02-22T11:01:02Z', guest: 'Cosmin Farcas' },
  'ufuLD-Icc4Q': { publishedAt: '2026-02-01T11:01:35Z', guest: 'Alexia Babarit' },
  '49KBWDfVOoI': { publishedAt: '2026-01-09T18:00:05Z', guest: 'Aloïs Ruetsch' },
  '-H6F5MdA-dI': { publishedAt: '2025-12-19T20:00:01Z', guest: 'Lionel Iselin' },
  'ZLobyHdAtjw': { publishedAt: '2025-12-05T19:00:41Z', guest: 'Liana Durand' },
  'T8mkWYLSGGU': { publishedAt: '2025-11-21T13:01:05Z', guest: 'Maxime Halaoui' },
  '-iDxzqNLWfs': { publishedAt: '2025-11-07T20:08:15Z', guest: 'Vincent Audax' }
};
