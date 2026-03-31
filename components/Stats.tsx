import Image from 'next/image';

export default function Stats() {
  const demoFlowSteps = [
    { src: '/ct-pilot-demo3-latest.PNG', label: 'Gap Analysis', alt: 'Gap Analysis view' },
    { src: '/ct-pilot-demo4-latest.PNG', label: 'Risk Register', alt: 'Risk Register view' },
    { src: '/ct-pilot-demo5-latest.PNG', label: 'Controls', alt: 'Controls view' },
    { src: '/ct-pilot-demo6-latest.PNG', label: 'Implementation', alt: 'Implementation view' },
  ];

  return (
    <section className="pt-4 pb-20 px-2 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Visualization */}
        <div id="features" className="mb-16 bg-gradient-to-br from-blue-950/40 to-blue-950/30 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg scroll-mt-[48px] md:scroll-mt-[80px]">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">
            Understand your compliance status
          </h3>
          <div className="rounded-lg overflow-hidden w-full min-w-0">
            <div className="hidden md:flex flex-col items-center mt-4">
              {demoFlowSteps.map((step, index) => (
                <div key={step.label} className="w-full flex flex-col items-center">
                  <div className="w-full max-w-[461px]">
                    <p className="text-cyan-200 font-semibold text-sm sm:text-base mb-1">
                      {step.label}
                    </p>
                    <div className="relative z-20 rounded-lg shadow-xl border border-gray-200 overflow-hidden bg-white/95">
                      <img
                        src={step.src}
                        alt={step.alt}
                        className="w-full h-auto block"
                        style={{ imageRendering: '-webkit-optimize-contrast' }}
                      />
                    </div>
                  </div>

                  {index < demoFlowSteps.length && (
                    <div
                      className={`relative z-10 w-full max-w-[461px] mt-[-44px] ${index === demoFlowSteps.length - 1 ? 'mb-16' : 'mb-[4px]'} translate-y-[24px] flex ${index % 2 === 0 ? 'justify-end mr-[-121px]' : 'justify-start ml-[-121px]'}`}
                    >
                      {index === 0 && (
                        <p className="absolute top-1/2 -translate-y-1/2 right-[-112px] lg:right-[-142px] xl:right-[-168px] text-center text-cyan-200 text-[11px] sm:text-xs font-medium w-[110px] lg:w-[130px] xl:w-[150px] leading-snug break-words">
                          Ctrl Tower understands who you are and what you do, in depth
                        </p>
                      )}
                      {index === 1 && (
                        <p className="absolute top-1/2 -translate-y-1/2 left-[-112px] lg:left-[-142px] xl:left-[-168px] text-center text-cyan-200 text-[11px] sm:text-xs font-medium w-[110px] lg:w-[130px] xl:w-[150px] leading-snug break-words">
                          Identifies risks that actually matter to you
                        </p>
                      )}
                      {index === 2 && (
                        <p className="absolute top-1/2 -translate-y-1/2 right-[-112px] lg:right-[-142px] xl:right-[-168px] text-center text-cyan-200 text-[11px] sm:text-xs font-medium w-[110px] lg:w-[130px] xl:w-[150px] leading-snug break-words">
                          Designs controls that you can achieve
                        </p>
                      )}
                      {index === 3 && (
                        <p className="absolute top-1/2 -translate-y-1/2 left-[-112px] lg:left-[-142px] xl:left-[-168px] text-center text-cyan-200 text-[11px] sm:text-xs font-medium w-[110px] lg:w-[130px] xl:w-[160px] leading-snug break-words">
                          Automatically executes tasks to make you secure and therefore compliant
                        </p>
                      )}
                      <svg
                        viewBox="0 0 64 64"
                        className="w-20 h-20"
                        aria-hidden="true"
                      >
                        <defs>
                          <marker
                            id={`desktop-semicircle-arrow-${index}`}
                            markerWidth="18"
                            markerHeight="18"
                            refX="5"
                            refY="9"
                            orient="auto"
                            markerUnits="userSpaceOnUse"
                          >
                            <path d="M0,0 L0,18 L18,9 z" fill="#ffffff" />
                          </marker>
                        </defs>
                        {index % 2 === 0 ? (
                          <path
                            d="M14 6 C48 12, 52 40, 36 52"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="5.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            markerEnd={`url(#desktop-semicircle-arrow-${index})`}
                          />
                        ) : (
                          <path
                            d="M50 6 C16 12, 12 40, 28 52"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="5.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            markerEnd={`url(#desktop-semicircle-arrow-${index})`}
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="md:hidden flex flex-col items-center mt-4">
              {demoFlowSteps.map((step, index) => (
                <div key={`${step.label}-mobile`} className="w-full flex flex-col items-center">
                  <div className="w-full max-w-[191px]">
                    <p className="text-cyan-200 font-semibold text-sm mb-1">
                      {step.label}
                    </p>
                    <div className="relative z-20 rounded-lg shadow-xl border border-gray-200 overflow-hidden bg-white/95">
                      <img
                        src={step.src}
                        alt={step.alt}
                        className="w-full h-auto block"
                        style={{ imageRendering: '-webkit-optimize-contrast' }}
                      />
                    </div>
                  </div>

                  {index < demoFlowSteps.length && (
                    <div
                      className={`relative z-10 w-full max-w-[191px] mt-[-30px] ${index === demoFlowSteps.length - 1 ? 'mb-12' : 'mb-[4px]'} translate-y-[18px] flex ${index % 2 === 0 ? 'justify-end mr-[-77px]' : 'justify-start ml-[-77px]'}`}
                    >
                      {index === 0 && (
                        <p className="absolute top-1/2 -translate-y-1/2 right-[-98px] text-center text-cyan-200 text-[10px] font-medium w-[82px] leading-snug break-words">
                          Ctrl Tower understands who you are and what you do, in depth
                        </p>
                      )}
                      {index === 1 && (
                        <p className="absolute top-1/2 -translate-y-1/2 left-[-98px] text-center text-cyan-200 text-[10px] font-medium w-[82px] leading-snug break-words">
                          Identifies risks that actually matter to you
                        </p>
                      )}
                      {index === 2 && (
                        <p className="absolute top-1/2 -translate-y-1/2 right-[-98px] text-center text-cyan-200 text-[10px] font-medium w-[82px] leading-snug break-words">
                          Designs controls that you can achieve
                        </p>
                      )}
                      {index === 3 && (
                        <p className="absolute top-1/2 -translate-y-1/2 left-[-98px] text-center text-cyan-200 text-[10px] font-medium w-[96px] leading-snug break-words">
                          Automatically executes tasks to make you secure and therefore compliant
                        </p>
                      )}
                      <svg
                        viewBox="0 0 64 64"
                        className="w-14 h-14"
                        aria-hidden="true"
                      >
                        <defs>
                          <marker
                            id={`mobile-semicircle-arrow-${index}`}
                            markerWidth="15"
                            markerHeight="15"
                            refX="4.5"
                            refY="7.5"
                            orient="auto"
                            markerUnits="userSpaceOnUse"
                          >
                            <path d="M0,0 L0,15 L15,7.5 z" fill="#ffffff" />
                          </marker>
                        </defs>
                        {index % 2 === 0 ? (
                          <path
                            d="M14 6 C48 12, 52 40, 36 52"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            markerEnd={`url(#mobile-semicircle-arrow-${index})`}
                          />
                        ) : (
                          <path
                            d="M50 6 C16 12, 12 40, 28 52"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            markerEnd={`url(#mobile-semicircle-arrow-${index})`}
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              ))}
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

