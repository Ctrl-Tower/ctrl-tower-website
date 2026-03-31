'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-16 md:pt-20 pb-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
            {/* Mobile: 4 lines */}
            <span className="block sm:hidden">Automate</span>
            <span className="block sm:hidden">Compliance.</span>
            <span className="block sm:hidden">Accelerate</span>
            <span className="block sm:hidden">Growth.</span>
            {/* Small screens and up: 2 lines */}
            <span className="hidden sm:block whitespace-nowrap">Automate Compliance.</span>
            <span className="hidden sm:block whitespace-nowrap">Accelerate Growth.</span>
          </h1>
          
          <p className="text-base sm:text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
            {/* Mobile: continuous text */}
            <span className="block sm:hidden">Ctrl Tower simplifies SOC 2, GDPR, ISO 27001, and more - powered by AI.</span>
            {/* Small screens and up */}
            <span className="hidden sm:block">
              Ctrl Tower simplifies SOC 2, GDPR, ISO 27001, and more - powered by AI.
            </span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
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
              Compliance Standards
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

