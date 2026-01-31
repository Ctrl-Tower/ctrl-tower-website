import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <FAQ />
      <Footer />
    </main>
  );
}

