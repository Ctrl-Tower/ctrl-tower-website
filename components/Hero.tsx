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
              {/* Tower/Thermometer Illustration */}
              <div className="absolute left-0 top-10 sm:top-0 w-48 h-64 sm:w-64 sm:h-80 lg:w-80 lg:h-96">
                <svg viewBox="0 0 200 300" className="w-full h-full">
                  <defs>
                    <linearGradient id="towerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#007FFF" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#0050FF" stopOpacity="0.5" />
                    </linearGradient>
                    <linearGradient id="capGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="1" />
                      <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  
                  {/* Main tower column with rounded ends */}
                  <rect x="85" y="50" width="30" height="200" fill="url(#towerGrad)" rx="15" />
                  
                  {/* Three horizontal scale markings inside */}
                  <line x1="90" y1="100" x2="110" y2="100" stroke="#00CFFF" strokeWidth="2" opacity="0.8" />
                  <line x1="90" y1="150" x2="110" y2="150" stroke="#00CFFF" strokeWidth="2" opacity="0.8" />
                  <line x1="90" y1="200" x2="110" y2="200" stroke="#00CFFF" strokeWidth="2" opacity="0.8" />
                  
                  {/* Squarish cap at top */}
                  <rect x="80" y="20" width="40" height="30" fill="url(#capGrad)" rx="5" />
                  <circle cx="100" cy="35" r="6" fill="#00CFFF" opacity="1" />
                  
                  {/* Wavy lines extending from top */}
                  <path d="M 120 35 Q 130 30, 140 35" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.7" />
                  <path d="M 120 35 Q 135 25, 150 35" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.5" />
                  <path d="M 120 35 Q 140 20, 160 35" stroke="#00CFFF" strokeWidth="1" fill="none" opacity="0.4" />
                  
                  {/* Prominent circle at bottom with concentric circles */}
                  <circle cx="100" cy="240" r="25" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.4" />
                  <circle cx="100" cy="240" r="35" stroke="#00BFFF" strokeWidth="1.5" fill="none" opacity="0.3" />
                  <circle cx="100" cy="240" r="18" fill="#00CFFF" opacity="0.6" />
                  
                  {/* Smaller solid circle at base */}
                  <circle cx="100" cy="250" r="8" fill="#00BFFF" opacity="0.9" />
                </svg>
              </div>

              {/* Human Head Illustration */}
              <div className="absolute right-8 sm:right-16 lg:right-24 top-32 sm:top-40 lg:top-20 w-48 h-64 sm:w-64 sm:h-80 lg:w-80 lg:h-96">
                <svg viewBox="0 0 200 300" className="w-full h-full">
                  <defs>
                    <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.7" />
                      <stop offset="50%" stopColor="#007FFF" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#0050FF" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Head silhouette in profile - cleaner shape */}
                  <ellipse cx="100" cy="140" rx="50" ry="70" fill="url(#headGrad)" opacity="0.7" />
                  
                  {/* Forehead area */}
                  <ellipse cx="95" cy="80" rx="35" ry="40" fill="url(#headGrad)" opacity="0.6" />
                  
                  {/* Chin area */}
                  <ellipse cx="105" cy="200" rx="30" ry="35" fill="url(#headGrad)" opacity="0.6" />
                  
                  {/* Central network circle with outline */}
                  <circle cx="120" cy="130" r="22" stroke="#00CFFF" strokeWidth="2" fill="none" opacity="0.6" />
                  <circle cx="120" cy="130" r="15" fill="#007FFF" opacity="0.8" />
                  
                  {/* Network dots connected by lines */}
                  <circle cx="100" cy="100" r="4" fill="#00CFFF" opacity="0.9" />
                  <circle cx="110" cy="110" r="4" fill="#00BFFF" opacity="0.9" />
                  <circle cx="105" cy="150" r="4" fill="#00CFFF" opacity="0.9" />
                  <circle cx="115" cy="160" r="4" fill="#00BFFF" opacity="0.9" />
                  <circle cx="130" cy="150" r="4" fill="#007FFF" opacity="0.9" />
                  <circle cx="135" cy="140" r="4" fill="#00CFFF" opacity="0.9" />
                  
                  {/* Connecting lines from central circle to dots */}
                  <line x1="120" y1="130" x2="100" y2="100" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="120" y1="130" x2="110" y2="110" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="120" y1="130" x2="105" y2="150" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="120" y1="130" x2="115" y2="160" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="120" y1="130" x2="130" y2="150" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  <line x1="120" y1="130" x2="135" y2="140" stroke="#00BFFF" strokeWidth="1.5" opacity="0.6" />
                  
                  {/* Small dots floating around exterior */}
                  <circle cx="60" cy="100" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="70" cy="85" r="3" fill="#007FFF" opacity="0.8" />
                  <circle cx="65" cy="180" r="3" fill="#00BFFF" opacity="0.8" />
                  <circle cx="150" cy="110" r="3" fill="#00CFFF" opacity="0.8" />
                  <circle cx="155" cy="170" r="3" fill="#007FFF" opacity="0.8" />
                  
                  {/* Subtle curved lines below head */}
                  <path d="M 80 220 Q 90 215, 100 220" stroke="#00CFFF" strokeWidth="1.5" fill="none" opacity="0.4" />
                  <path d="M 85 230 Q 95 225, 105 230" stroke="#00BFFF" strokeWidth="1" fill="none" opacity="0.3" />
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

