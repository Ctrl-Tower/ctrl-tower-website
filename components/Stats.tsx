import Image from 'next/image';

export default function Stats() {
  const stats = [
    {
      number: '80%',
      label: 'Time saved vs manual compliance',
    },
    {
      number: '95%',
      label: 'Compliance gaps auto-identified',
    },
    {
      number: '60%',
      label: 'Auto-fixable items',
    },
  ];

  const additionalStats = [
    {
      number: '90%',
      label: 'Coverage',
    },
    {
      number: '10%',
      label: 'Issues',
    },
    {
      number: '120',
      label: 'Controls',
    },
  ];

  const standards = ['SOC 2', 'GDPR', 'ISO 27001', 'NIST', 'HIPAA'];

  return (
    <section className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Visualization */}
        <div id="features" className="mb-16 bg-gradient-to-br from-blue-950/40 to-blue-950/30 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg scroll-mt-14 md:scroll-mt-24">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-center">
            Understand your compliance status
          </h3>
          <p className="text-white mb-6 text-center max-w-3xl mx-auto">
            See how your systems, policies, and practices align with SOC 2, ISO 27001, HIPAA, and other frameworks in real time.
          </p>
          <div className="rounded-lg overflow-hidden">
            <Image
              src="/platform-demo.png"
              alt="Ctrl Tower Platform Demo"
              width={1600}
              height={800}
              className="w-full h-auto"
              quality={100}
              priority
              unoptimized
              style={{ 
                imageRendering: '-webkit-optimize-contrast'
              } as React.CSSProperties}
            />
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-12">
          Compliance has changed how businesses operate…
        </h2>
        
        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-8 rounded-2xl bg-blue-950/30 backdrop-blur-sm hover:shadow-lg transition">
              <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-white">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats - 3 squares */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-8">
          {additionalStats.map((stat, index) => (
            <div key={index} className="text-center p-4 sm:p-8 rounded-2xl bg-blue-950/30 backdrop-blur-sm hover:shadow-lg transition aspect-square flex flex-col items-center justify-center">
              <div className="text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm sm:text-lg text-white">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Compliance Standards */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {/* SOC 2 - US Flag with star rows */}
          <div className="relative w-[70px] h-[36px] sm:w-[90px] sm:h-[44px] rounded-lg overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition flex items-center justify-center">
            <div className="absolute inset-0 bg-[#002868]">
              {/* US Stars - two horizontal rows at top and bottom */}
              <div className="absolute top-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
              <div className="absolute bottom-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
            </div>
            <span className="relative text-sm sm:text-base font-semibold text-white">SOC 2</span>
          </div>

          {/* GDPR - EU Flag with circular stars */}
          <div className="relative w-[70px] h-[36px] sm:w-[90px] sm:h-[44px] rounded-lg overflow-hidden border border-yellow-400/30 hover:border-yellow-400/60 transition flex items-center justify-center">
            <div className="absolute inset-0 bg-[#003399]">
              {/* EU Stars in circle pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                {[...Array(12)].map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180);
                  const x = 50 + 35 * Math.cos(angle);
                  const y = 50 + 35 * Math.sin(angle);
                  return (
                    <text
                      key={i}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#FFCC00"
                      fontSize="12"
                    >★</text>
                  );
                })}
              </svg>
            </div>
            <span className="relative text-sm sm:text-base font-semibold text-white">GDPR</span>
          </div>

          {/* ISO 27001 - Globe */}
          <div className="relative w-[70px] h-[36px] sm:w-[90px] sm:h-[44px] rounded-lg overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition flex items-center justify-center">
            <div className="absolute inset-0 bg-blue-950/80">
              {/* Globe with intersecting lines */}
              <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                {/* Globe circle */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="white" strokeWidth="2"/>
                {/* Vertical ellipse (meridian) */}
                <ellipse cx="50" cy="50" rx="15" ry="35" fill="none" stroke="white" strokeWidth="1.5"/>
                {/* Horizontal line (equator) */}
                <line x1="15" y1="50" x2="85" y2="50" stroke="white" strokeWidth="1.5"/>
                {/* Latitude lines */}
                <ellipse cx="50" cy="50" rx="30" ry="12" fill="none" stroke="white" strokeWidth="1"/>
                <ellipse cx="50" cy="35" rx="22" ry="8" fill="none" stroke="white" strokeWidth="1"/>
                <ellipse cx="50" cy="65" rx="22" ry="8" fill="none" stroke="white" strokeWidth="1"/>
              </svg>
            </div>
            <span className="relative text-xs sm:text-sm font-semibold text-white">ISO 27001</span>
          </div>

          {/* NIST - US Flag with star rows */}
          <div className="relative w-[70px] h-[36px] sm:w-[90px] sm:h-[44px] rounded-lg overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition flex items-center justify-center">
            <div className="absolute inset-0 bg-[#002868]">
              {/* US Stars - two horizontal rows at top and bottom */}
              <div className="absolute top-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
              <div className="absolute bottom-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
            </div>
            <span className="relative text-sm sm:text-base font-semibold text-white">NIST</span>
          </div>

          {/* HIPAA - US Flag with star rows */}
          <div className="relative w-[70px] h-[36px] sm:w-[90px] sm:h-[44px] rounded-lg overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition flex items-center justify-center">
            <div className="absolute inset-0 bg-[#002868]">
              {/* US Stars - two horizontal rows at top and bottom */}
              <div className="absolute top-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
              <div className="absolute bottom-[2px] left-0 right-0 flex justify-around opacity-50">
                {[...Array(5)].map((_, i) => <span key={i} className="text-white text-[8px] sm:text-[10px]">★</span>)}
              </div>
            </div>
            <span className="relative text-sm sm:text-base font-semibold text-white">HIPAA</span>
          </div>
        </div>
      </div>
    </section>
  );
}

