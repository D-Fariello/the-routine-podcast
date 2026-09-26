import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const display = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap'
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const TITLE = 'The Routine : Discipline. Focus. Routine.';
const DESCRIPTION =
  'The Routine est le podcast qui raconte les histoires, les habitudes et les stratégies de celles et ceux qui construisent des résultats extraordinaires.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'The Routine',
    description: DESCRIPTION,
    type: 'website',
    siteName: 'The Routine',
    locale: 'fr_FR',
    alternateLocale: ['en_US', 'it_IT', 'es_ES']
  },
  twitter: { card: 'summary_large_image', title: 'The Routine', description: DESCRIPTION }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PodcastSeries',
  name: 'The Routine Podcast',
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  inLanguage: ['fr', 'en', 'it', 'es'],
  author: { '@type': 'Person', name: 'Dalila' },
  sameAs: [
    'https://open.spotify.com/show/6QOM8tcviz4zyqITwOarqo',
    'https://podcasts.apple.com/us/podcast/the-routine-podcast/id1869926993',
    'https://www.instagram.com/the.routineofficial',
    'https://www.tiktok.com/@the.routineofficial'
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-ivory font-sans text-grey-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
