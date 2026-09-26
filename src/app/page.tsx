import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { EpisodesSection } from '@/components/EpisodesSection';
import { GuestsSection } from '@/components/GuestsSection';
import { Mission } from '@/components/Mission';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <EpisodesSection />
        <GuestsSection />
        <Mission />
      </main>
      <Footer />
    </>
  );
}
