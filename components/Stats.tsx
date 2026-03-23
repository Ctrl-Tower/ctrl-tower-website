import Image from 'next/image';

export default function Stats() {
  return (
    <section className="pt-4 pb-20 px-2 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Visualization */}
        <div id="features" className="mb-16 bg-gradient-to-br from-blue-950/40 to-blue-950/30 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg scroll-mt-[48px] md:scroll-mt-[80px]">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-center">
            Understand your compliance status
          </h3>
          <p className="text-white mb-6 text-center max-w-3xl mx-auto">
            See how your systems, policies, and practices align with SOC 2, ISO 27001, HIPAA, and other frameworks in real time.
          </p>
          <div className="rounded-lg overflow-hidden w-full min-w-0">
            <div className="flex flex-nowrap items-center justify-center gap-6 mx-auto flex-shrink-0" style={{ width: '1056px' }}>
              <div className="flex-shrink-0 w-[480px] rounded-lg overflow-hidden">
                <Image
                  src="/soc2-assessment.png"
                  alt="SOC2 Assessment"
                  width={480}
                  height={360}
                  className="w-full h-auto block"
                  quality={100}
                  unoptimized
                  style={{ imageRendering: '-webkit-optimize-contrast' } as React.CSSProperties}
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center w-14" aria-hidden="true">
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <path d="M10 28h32m0 0l-10-10m10 10l-10 10" stroke="#90EE90" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex-shrink-0 w-[480px] rounded-lg overflow-hidden">
                <Image
                  src="/questionnaire-complete.png"
                  alt="Questionnaire Complete"
                  width={480}
                  height={360}
                  className="w-full h-auto block"
                  quality={100}
                  unoptimized
                  style={{ imageRendering: '-webkit-optimize-contrast' } as React.CSSProperties}
                />
              </div>
            </div>
          </div>
        </div>

        <h2 id="about" className="text-3xl sm:text-4xl font-bold text-center text-white mb-12 scroll-mt-14 md:scroll-mt-24">
          Compliance has changed how businesses operate…
        </h2>
        
        {/* Compliance Standards - same size squares as stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-[420px] sm:max-w-[540px] md:max-w-[720px] mx-auto justify-items-center compliance-logos">
          {/* SOC 2 - AICPA SOC logo */}
          <a href="https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2" target="_blank" rel="noopener noreferrer" className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition backdrop-blur-sm hover:shadow-lg group block" style={{ backgroundColor: '#ffffff' }}>
            <img
              src="/soc2-logo-clean.png"
              alt="AICPA SOC for Service Organizations"
              className="absolute inset-0 w-full h-full object-contain p-6"
              style={{ imageRendering: '-webkit-optimize-contrast' }}
            />
          </a>

          {/* GDPR - Official logo */}
          <a href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer" className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-yellow-400/30 hover:border-yellow-400/60 transition backdrop-blur-sm hover:shadow-lg group block" style={{ backgroundColor: '#ffffff' }}>
            <img
              src="/gdpr-logo.png"
              alt="GDPR - General Data Protection Regulation"
              className="absolute inset-0 w-full h-full object-contain p-6"
              style={{ imageRendering: '-webkit-optimize-contrast' }}
            />
          </a>

          {/* ISO 27001 - Official logo */}
          <div className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition backdrop-blur-sm hover:shadow-lg group" style={{ backgroundColor: '#ffffff' }}>
            <div className="absolute inset-0 flex items-center justify-center p-1 pointer-events-none">
              <Image
                src="/iso27001-logo.png"
                alt="ISO 27001"
                width={200}
                height={100}
                className="w-full h-full max-w-full max-h-full object-contain"
                quality={100}
                unoptimized
                style={{ imageRendering: '-webkit-optimize-contrast' } as React.CSSProperties}
              />
            </div>
            <a href="https://www.iso.org/standard/27001" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label="Visit ISO 27001 official website" />
          </div>

          {/* NIST - Official logo */}
          <div className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition backdrop-blur-sm hover:shadow-lg group" style={{ backgroundColor: '#ffffff' }}>
            <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
              <Image
                src="/nist-logo.png"
                alt="NIST - National Institute of Standards and Technology"
                width={200}
                height={80}
                className="w-full max-w-[85%] h-auto object-contain"
                quality={100}
                unoptimized
                style={{ imageRendering: '-webkit-optimize-contrast' } as React.CSSProperties}
              />
            </div>
            <a href="https://www.nist.gov/" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label="Visit NIST official website" />
          </div>

          {/* HIPAA - Official logo */}
          <a href="https://www.hhs.gov/hipaa" target="_blank" rel="noopener noreferrer" className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition backdrop-blur-sm hover:shadow-lg group block" style={{ backgroundColor: '#ffffff' }}>
            <img
              src="/hipaa-logo.png"
              alt="HIPAA - Health Insurance Portability and Accountability Act"
              className="absolute inset-0 w-full h-full object-contain p-6"
              style={{ imageRendering: '-webkit-optimize-contrast' }}
            />
          </a>

          {/* PCI DSS - Official logo */}
          <a href="https://www.pcisecuritystandards.org/" target="_blank" rel="noopener noreferrer" className="relative w-full max-w-[180px] sm:max-w-[170px] md:max-w-[200px] aspect-square rounded-2xl overflow-hidden border border-blue-400/30 hover:border-blue-400/60 transition backdrop-blur-sm hover:shadow-lg group block" style={{ backgroundColor: '#ffffff' }}>
            <img
              src="/pci-dss-compliant.png"
              alt="PCI DSS Compliant"
              className="absolute inset-0 w-full h-full object-contain p-2"
              style={{ imageRendering: '-webkit-optimize-contrast' }}
            />
          </a>
        </div>
      </div>
    </section>
  );
}

