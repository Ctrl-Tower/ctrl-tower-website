'use client';

import Link from 'next/link';
import ComplianceDashboard from './ComplianceDashboard';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-400 overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-6 xl:col-span-5">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="block whitespace-nowrap">Automate Compliance.</span>
              <span className="block whitespace-nowrap">Accelerate Growth.</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl">
              <span className="block whitespace-nowrap">Control Tower simplifies SOC 2, GDPR, ISO 27001,</span>
              <span className="block whitespace-nowrap">and more - powered by AI.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                href="/contact" 
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-cyan-500 hover:to-blue-600 transition shadow-lg text-center"
              >
                Request a Demo
              </Link>
              <Link 
                href="#about" 
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition shadow-lg text-center"
              >
                Our story
              </Link>
            </div>
            
            {/* Logo/Illustration */}
            <div className="relative w-full max-w-md">
              <picture>
                <source srcSet="/tower-logo.webp" type="image/webp" />
                <source srcSet="/tower-logo.png" type="image/png" />
                <source srcSet="/tower-logo.jpg" type="image/jpeg" />
                <img
                  src="/tower-logo.png"
                  alt="Control Tower Logo"
                  className="w-full h-auto"
                  style={{ objectFit: 'contain' }}
                />
              </picture>
            </div>
          </div>

          {/* Right Content - Dashboard only */}
          <div className="lg:col-span-6 xl:col-span-7 relative mt-8 lg:mt-0">
            <div className="flex justify-end">
              <div className="w-full sm:w-80 lg:w-80 scale-150 origin-top-right">
                <ComplianceDashboard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

