import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Frameworks from "@/components/Frameworks";
import UseCases from "@/components/UseCases";
import FAQ from "@/components/FAQ";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-ink text-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Frameworks />
      <UseCases />
      <FAQ />
      <CTABand />
      <Footer />
    </main>
  );
}
