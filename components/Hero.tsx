'use client';

import Link from 'next/link';
import Image from 'next/image';
import ComplianceDashboard from './ComplianceDashboard';

export default function Hero() {
  return (
    <section className="relative pt-16 md:pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-400 overflow-x-hidden min-h-screen">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-6 xl:col-span-5 2xl:col-span-5">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {/* Mobile: 4 lines, Desktop: 2 lines */}
              <span className="block sm:hidden">Automate</span>
              <span className="block sm:hidden">Compliance.</span>
              <span className="block sm:hidden">Accelerate</span>
              <span className="block sm:hidden">Growth.</span>
              <span className="hidden sm:block whitespace-nowrap">Automate Compliance.</span>
              <span className="hidden sm:block whitespace-nowrap">Accelerate Growth.</span>
            </h1>
            
            <p className="text-base sm:text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              {/* Mobile: continuous text */}
              <span className="block sm:hidden">Control Tower simplifies SOC 2, GDPR, ISO 27001, and more - powered by AI.</span>
              {/* Desktop: break at 27001, */}
              <span className="hidden sm:block">
                <span className="whitespace-nowrap">Control Tower simplifies SOC 2, GDPR, ISO 27001,</span>
                <br />
                and more - powered by AI.
              </span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                href="/contact" 
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:from-cyan-500 hover:to-blue-600 transition shadow-lg text-center"
              >
                Request a Demo
              </Link>
              <Link 
                href="#about" 
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition shadow-lg text-center"
              >
                Our story
              </Link>
            </div>
            
            {/* Logo with gradient background overlay */}
            <div className="relative w-full max-w-sm mb-8">
              <div className="relative bg-gradient-to-br from-blue-950 via-blue-800 to-blue-400 rounded-lg p-4 overflow-hidden">
                <div className="relative">
                  <Image
                    src="/ctrl-tower-logo.png"
                    alt="Ctrl Tower Logo"
                    width={800}
                    height={400}
                    className="w-full h-auto"
                    quality={100}
                    priority
                    unoptimized
                    style={{ 
                      objectFit: 'contain',
                      imageRendering: 'crisp-edges'
                    } as React.CSSProperties}
                  />
                </div>
              </div>
            </div>
            
            {/* Dashboard on iPhone only - under logo, same size as logo square (40px x 40px) */}
            <div className="block sm:hidden w-10 h-10 mb-8 relative overflow-hidden rounded-lg">
              <div className="absolute inset-0" style={{ transform: 'scale(0.08)', transformOrigin: 'top left' }}>
                <ComplianceDashboard />
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard only */}
          <div className="lg:col-span-6 xl:col-span-7 2xl:col-span-7 relative mt-8 lg:mt-0 xl:mt-32 2xl:mt-40">
            {/* iPhone: centered, Desktop: right-aligned with responsive scaling */}
            <div className="flex justify-center md:justify-end lg:justify-end">
              {/* Desktop: only shows when there's enough space to avoid intersection */}
              <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-80 xl:w-80 2xl:w-80 scale-100 sm:scale-90 md:scale-100 lg:scale-125 xl:scale-150 2xl:scale-150 origin-center md:origin-top-right hidden xl:block">
                <ComplianceDashboard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

