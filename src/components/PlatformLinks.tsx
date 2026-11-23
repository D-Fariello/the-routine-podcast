import { APPLE_PODCASTS_URL, SPOTIFY_URL, YOUTUBE_URL } from '@/lib/links';

// Full-colour platform logos (brand colours are kept as-is so they stay recognisable).

function SpotifyLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1DB954" />
      <path
        d="M6.4 9.3c3.7-1.1 8-.8 11.3 1.1M7 12.4c3-.9 6.5-.6 9.2.9M7.6 15.4c2.4-.7 5-.5 7.1.7"
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ApplePodcastsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="apg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F452FF" />
          <stop offset="1" stopColor="#832BC1" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5.5" fill="url(#apg)" />
      <circle cx="12" cy="10" r="2.1" fill="#fff" />
      <path d="M10.6 13.4h2.8l-.5 5.4h-1.8z" fill="#fff" />
      <path
        d="M8.2 15.3a5.2 5.2 0 1 1 7.6 0M6.4 17.2a7.8 7.8 0 1 1 11.2 0"
        fill="none"
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function YouTubeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="0.5" y="4" width="23" height="16" rx="4.5" fill="#FF0000" />
      <path d="M10 8.6v6.8l5.8-3.4z" fill="#fff" />
    </svg>
  );
}

const PLATFORMS = [
  { key: 'spotify', label: 'Spotify', Logo: SpotifyLogo, href: SPOTIFY_URL },
  { key: 'apple', label: 'Apple Podcasts', Logo: ApplePodcastsLogo, href: APPLE_PODCASTS_URL },
  { key: 'youtube', label: 'YouTube', Logo: YouTubeLogo, href: YOUTUBE_URL }
] as const;

/** Large, clickable platform logos with their names. */
export function PlatformLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {PLATFORMS.map(({ key, label, Logo, href }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line bg-white pl-2.5 pr-4 text-sm font-semibold text-ink shadow-softer transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-soft"
        >
          <Logo className="h-7 w-7 shrink-0" />
          {label}
        </a>
      ))}
    </div>
  );
}
