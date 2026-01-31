'use client';

import Cal from '@calcom/embed-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';


export default function Contact() {
  return (
    <main className="min-h-screen relative bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950">
      <ParticleBackground />
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Get in touch
            </h1>
            <p className="text-xl sm:text-2xl text-white max-w-3xl mx-auto leading-relaxed">
              {/* iPhone: continuous text */}
              <span className="block sm:hidden">Talk to our team about how Control Tower can help your business stay compliant, secure, and audit-ready.</span>
              {/* Desktop: original format with line break */}
              <span className="hidden sm:block">
                Talk to our team about how Control Tower can help your business<br />
                stay compliant, secure, and audit-ready.
              </span>
            </p>
          </div>

          <div className="max-w-6xl mx-auto ">
            <Cal 
              calLink="alecswang/30min" 
              config={{ 
                theme: "dark",
                layout: "month_view"
              }}
              style={{ width: '100%', height: '700px' }}
            />

            <div className="mt-12 text-center">
              <p className="text-white mb-4">
                Or contact us directly at{' '}
                <a href="mailto:contact@ctrltower.org" className="text-black hover:underline font-medium">
                  contact@ctrltower.org
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

