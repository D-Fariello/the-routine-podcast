import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { EpisodesSection } from '@/components/EpisodesSection';
import { GuestsSection } from '@/components/GuestsSection';
import { Mission } from '@/components/Mission';
import { BecomeGuest } from '@/components/BecomeGuest';
import { CoachingBridge } from '@/components/CoachingBridge';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EpisodesSection />
        <GuestsSection />
        <BecomeGuest />
        <Mission />
        <CoachingBridge />
      </main>
      <Footer />
    </>
  );
}
