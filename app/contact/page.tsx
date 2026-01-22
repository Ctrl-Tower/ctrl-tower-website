'use client';

import Cal from '@calcom/embed-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Contact() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-blue-800 to-blue-400">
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

          <div className="max-w-6xl mx-auto relative">
            <Cal 
              calLink="alecswang/30min" 
              config={{ 
                theme: "dark",
                layout: "month_view",
                hideEventTypeDetails: false
              }}
              style={{ width: '100%', height: '700px' }}
            />
            <style jsx global>{`
              /* Hide Cal.com logo and branding */
              iframe[src*="cal.com"] ~ *,
              [data-cal-namespace] a[href*="cal.com"],
              [data-cal-namespace] img[alt*="Cal.com"],
              [data-cal-namespace] img[alt*="cal.com"],
              [data-cal-namespace] svg[aria-label*="Cal.com"],
              [data-cal-namespace] svg[aria-label*="cal.com"],
              [class*="cal-branding"],
              [class*="cal-logo"],
              [id*="cal-branding"],
              [id*="cal-logo"] {
                display: none !important;
                visibility: hidden !important;
                opacity: 0 !important;
                height: 0 !important;
                width: 0 !important;
              }
            `}</style>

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

