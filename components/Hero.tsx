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
            
            {/* Logo/Illustration - Futuristic Tower */}
            <div className="relative w-full max-w-md mt-8">
              <svg viewBox="0 0 300 400" className="w-full h-auto">
                <defs>
                  <linearGradient id="towerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#007FFF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#0050FF" stopOpacity="0.5" />
                  </linearGradient>
                  <linearGradient id="coreGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FF00FF" stopOpacity="1" />
                    <stop offset="100%" stopColor="#FF0080" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Background subtle dots */}
                <circle cx="50" cy="150" r="2" fill="#00CFFF" opacity="0.4" />
                <circle cx="250" cy="180" r="2" fill="#00BFFF" opacity="0.4" />
                <circle cx="80" cy="250" r="2" fill="#007FFF" opacity="0.4" />
                <circle cx="220" cy="220" r="2" fill="#00CFFF" opacity="0.4" />
                
                {/* Concentric ripples */}
                <circle cx="150" cy="320" r="30" stroke="#00CFFF" strokeWidth="1" fill="none" opacity="0.2" />
                <circle cx="150" cy="320" r="45" stroke="#00BFFF" strokeWidth="1" fill="none" opacity="0.15" />
                
                {/* Main Tower Structure */}
                {/* Roof/Top Section */}
                <polygon 
                  points="120,80 150,50 180,80 175,100 125,100" 
                  fill="url(#towerGradient)" 
                  stroke="#00CFFF" 
                  strokeWidth="2"
                  filter="url(#glow)"
                  opacity="0.8"
                />
                
                {/* Mid-Section with horizontal band */}
                <rect x="130" y="100" width="40" height="120" fill="url(#towerGradient)" stroke="#00CFFF" strokeWidth="2" opacity="0.7" filter="url(#glow)" />
                <line x1="130" y1="160" x2="170" y2="160" stroke="#00CFFF" strokeWidth="2" opacity="0.6" />
                
                {/* Wavy lines emanating from top */}
                <path d="M 150 50 Q 160 40, 170 50" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.7" filter="url(#glow)" />
                <path d="M 150 50 Q 155 35, 160 50" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.6" filter="url(#glow)" />
                <path d="M 150 50 Q 165 30, 180 50" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.5" filter="url(#glow)" />
                <path d="M 150 50 Q 140 35, 130 50" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.6" filter="url(#glow)" />
                <path d="M 150 50 Q 135 30, 120 50" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.5" filter="url(#glow)" />
                
                {/* Circuit Board Base */}
                {/* Central glowing core (pink/magenta) */}
                <circle cx="150" cy="280" r="20" fill="url(#coreGradient)" opacity="0.9" filter="url(#glow)" />
                <circle cx="150" cy="280" r="12" fill="#FF00FF" opacity="1" filter="url(#glow)" />
                
                {/* Line extending downward from core */}
                <line x1="150" y1="300" x2="150" y2="320" stroke="#FF00FF" strokeWidth="3" opacity="0.9" filter="url(#glow)" />
                
                {/* Circuitry lines branching out */}
                <line x1="150" y1="280" x2="120" y2="260" stroke="#00CFFF" strokeWidth="2" opacity="0.7" filter="url(#glow)" />
                <line x1="150" y1="280" x2="180" y2="260" stroke="#00CFFF" strokeWidth="2" opacity="0.7" filter="url(#glow)" />
                <line x1="150" y1="280" x2="130" y2="300" stroke="#00CFFF" strokeWidth="2" opacity="0.7" filter="url(#glow)" />
                <line x1="150" y1="280" x2="170" y2="300" stroke="#00CFFF" strokeWidth="2" opacity="0.7" filter="url(#glow)" />
                
                {/* Connection points/circular pads */}
                <circle cx="120" cy="260" r="4" fill="#00CFFF" opacity="0.9" filter="url(#glow)" />
                <circle cx="180" cy="260" r="4" fill="#00CFFF" opacity="0.9" filter="url(#glow)" />
                <circle cx="130" cy="300" r="4" fill="#00CFFF" opacity="0.9" filter="url(#glow)" />
                <circle cx="170" cy="300" r="4" fill="#00CFFF" opacity="0.9" filter="url(#glow)" />
                <circle cx="150" cy="320" r="5" fill="#FF00FF" opacity="0.9" filter="url(#glow)" />
              </svg>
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

