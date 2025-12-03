'use client';

import Cal from '@calcom/embed-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';


export default function Contact() {
  return (
    <main className="min-h-screen relative">
      <ParticleBackground />
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-blue-950/20 to-gray-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Get in touch
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto">
              Talk to our team about how Ctrl Tower can help your business<br />
              stay compliant, secure, and audit-ready.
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
              <p className="text-gray-400 mb-4">
                Or contact us directly at{' '}
                <a href="mailto:contact@ctrltower.org" className="text-blue-400 hover:underline font-medium">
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

