// Lucide covers YouTube, Instagram, Mail, etc. — these fill the gaps
// (Spotify, Apple Podcasts, TikTok) with the same minimal, monochrome,
// currentColor-driven line style so every icon in the UI feels like one family.

export function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M7 10.5c3.2-1 7-.8 10 .8M7.5 13.3c2.6-.8 5.6-.6 8 .6M8 16c2-.6 4.4-.5 6.2.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ApplePodcastsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 8.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill="currentColor" />
      <path
        d="M9.3 17c.3-2.6 1-3.4 2.7-3.4s2.4.8 2.7 3.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 4v10.2a3.4 3.4 0 1 1-2.4-3.26"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 4c.4 2.2 2 3.8 4.2 4.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
