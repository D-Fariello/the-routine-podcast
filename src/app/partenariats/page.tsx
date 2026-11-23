import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PartnersPage } from '@/components/PartnersPage';

export const metadata: Metadata = {
  title: 'Brands & Partenariats | The Routine',
  description:
    'Associez votre marque à The Routine : présentation du podcast, audience, formats de collaboration (épisode sponsorisé, mention, contenus réseaux sociaux) et contact.',
  alternates: { canonical: '/partenariats' },
  openGraph: { url: '/partenariats', title: 'Brands & Partenariats | The Routine' }
};

export default function Partenariats() {
  return (
    <>
      <Navbar />
      <main>
        <PartnersPage />
      </main>
      <Footer />
    </>
  );
}
