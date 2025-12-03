import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  return (
    <main className="min-h-screen relative">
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

