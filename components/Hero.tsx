'use client';

import Link from 'next/link';
import ComplianceDashboard from './ComplianceDashboard';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-400 overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 xl:col-span-5">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Automate Compliance.
              <br />
              Accelerate Growth.
            </h1>
            
            <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl">
              Control Tower simplifies SOC 2, GDPR, ISO 27001, and more - powered by AI.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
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
          </div>

          {/* Right Content - Illustrations and Dashboard */}
          <div className="lg:col-span-6 xl:col-span-7 relative mt-12 lg:mt-0">
            <div className="relative h-[600px] sm:h-[700px] lg:h-[800px]">
              {/* Lighthouse/Tower Illustration */}
              <div className="absolute left-0 top-10 sm:top-0 w-48 h-64 sm:w-64 sm:h-80 lg:w-80 lg:h-96">
                <svg viewBox="0 0 200 300" className="w-full h-full">
                  {/* Lighthouse base gradient */}
                  <defs>
                    <linearGradient id="lighthouseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#007FFF" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#0050FF" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient id="lightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="1" />
                      <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                  
                  {/* Light waves from top */}
                  <path d="M 100 20 Q 120 10, 140 20 T 180 20" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.6" />
                  <path d="M 100 20 Q 110 5, 120 20 T 140 20" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.4" />
                  <path d="M 100 20 Q 130 15, 160 20 T 200 20" stroke="#00CFFF" strokeWidth="1" fill="none" opacity="0.3" />
                  
                  {/* Lighthouse top (light housing) */}
                  <rect x="80" y="20" width="40" height="30" fill="url(#lightGrad)" rx="5" />
                  <circle cx="100" cy="35" r="8" fill="#00CFFF" opacity="0.9" />
                  
                  {/* Lighthouse body */}
                  <rect x="85" y="50" width="30" height="200" fill="url(#lighthouseGrad)" rx="3" />
                  
                  {/* Circuit board pattern on lighthouse */}
                  <line x1="95" y1="80" x2="105" y2="80" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="95" y1="100" x2="105" y2="100" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="95" y1="120" x2="105" y2="120" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  
                  {/* Circular connection point at base */}
                  <circle cx="100" cy="220" r="15" fill="#007FFF" opacity="0.3" />
                  <circle cx="100" cy="220" r="10" fill="#00BFFF" opacity="0.5" />
                  <line x1="85" y1="220" x2="75" y2="210" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  <line x1="115" y1="220" x2="125" y2="210" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  
                  {/* Concentric circles at base */}
                  <circle cx="100" cy="250" r="30" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.3" />
                  <circle cx="100" cy="250" r="45" stroke="#00BFFF" strokeWidth="1" fill="none" opacity="0.2" />
                  
                  {/* Small dots */}
                  <circle cx="120" cy="40" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="130" cy="180" r="3" fill="#007FFF" opacity="0.8" />
                </svg>
              </div>

              {/* AI Head Illustration */}
              <div className="absolute right-8 sm:right-16 lg:right-24 top-32 sm:top-40 lg:top-20 w-48 h-64 sm:w-64 sm:h-80 lg:w-80 lg:h-96">
                <svg viewBox="0 0 200 300" className="w-full h-full">
                  <defs>
                    <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#007FFF" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#0050FF" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  
                  {/* Human head silhouette in profile - single clean path */}
                  <path 
                    d="M 70 40 
                       Q 65 35, 70 30 
                       Q 80 25, 90 28 
                       Q 100 30, 105 40 
                       Q 110 50, 112 65 
                       Q 114 80, 115 100 
                       Q 116 120, 117 140 
                       Q 118 160, 120 180 
                       Q 122 200, 125 215 
                       Q 128 225, 132 228 
                       Q 136 230, 140 225 
                       Q 142 220, 142 215 
                       Q 142 210, 140 205 
                       Q 138 200, 136 195 
                       Q 134 190, 132 185 
                       Q 130 180, 128 175 
                       Q 126 170, 124 165 
                       Q 122 160, 120 155 
                       Q 118 150, 116 145 
                       Q 114 140, 112 135 
                       Q 110 130, 108 125 
                       Q 106 120, 104 115 
                       Q 102 110, 100 105 
                       Q 98 100, 96 95 
                       Q 94 90, 92 85 
                       Q 90 80, 88 75 
                       Q 86 70, 84 65 
                       Q 82 60, 80 55 
                       Q 78 50, 76 47 
                       Q 74 44, 72 42 
                       Q 70 40, 70 40 
                       Z" 
                    fill="url(#headGrad)" 
                    opacity="0.7"
                  />
                  
                  {/* Neck */}
                  <rect x="130" y="220" width="8" height="20" fill="url(#headGrad)" opacity="0.6" rx="2" />
                  
                  {/* Neural network/circuit pattern inside head (question mark shape) */}
                  <circle cx="130" cy="120" r="20" fill="#00CFFF" opacity="0.4" />
                  <circle cx="130" cy="120" r="12" fill="#007FFF" opacity="0.6" />
                  
                  {/* Lines connecting to dots (forming question mark pattern) */}
                  <line x1="130" y1="108" x2="125" y2="100" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  <line x1="125" y1="100" x2="120" y2="90" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  <line x1="120" y1="90" x2="115" y2="85" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  
                  <line x1="130" y1="132" x2="135" y2="140" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  <line x1="135" y1="140" x2="140" y2="150" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  <line x1="140" y1="150" x2="145" y2="160" stroke="#00BFFF" strokeWidth="2" opacity="0.6" />
                  
                  {/* Small connection dots */}
                  <circle cx="115" cy="85" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="120" cy="90" r="3" fill="#00BFFF" opacity="0.8" />
                  <circle cx="125" cy="100" r="3" fill="#007FFF" opacity="0.8" />
                  <circle cx="135" cy="140" r="3" fill="#00BFFF" opacity="0.8" />
                  <circle cx="140" cy="150" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="145" cy="160" r="3" fill="#007FFF" opacity="0.8" />
                  
                  {/* Arcs from back of head */}
                  <path d="M 160 180 Q 180 170, 200 180" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.4" />
                  <path d="M 160 200 Q 185 195, 200 200" stroke="#00BFFF" strokeWidth="1.5" fill="none" opacity="0.3" />
                  <path d="M 160 220 Q 180 215, 200 220" stroke="#007FFF" strokeWidth="1" fill="none" opacity="0.2" />
                  
                  {/* Small dots around head */}
                  <circle cx="60" cy="100" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="70" cy="80" r="3" fill="#007FFF" opacity="0.8" />
                  <circle cx="75" cy="200" r="3" fill="#00BFFF" opacity="0.8" />
                </svg>
              </div>

              {/* Compliance Dashboard - Positioned on far right */}
              <div className="absolute right-0 top-0 lg:top-auto lg:bottom-8 xl:bottom-12 w-full sm:w-80 lg:w-80 z-10">
                <ComplianceDashboard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

