import Image from 'next/image';

export default function ComplianceDashboard() {
  return (
    <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/30 backdrop-blur-sm rounded-xl overflow-hidden border border-cyan-400/20 shadow-xl">
      {/* Header with darker blue background */}
      <div className="bg-gradient-to-r from-blue-700/80 to-blue-800/80 px-6 py-4 border-b border-cyan-400/20">
        <h3 className="text-lg font-semibold text-white">Compliance Dashboard</h3>
      </div>
      
      {/* Metrics section */}
      <div className="p-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 bg-cyan-500/10 rounded-lg p-3 border border-cyan-400/20">
            <div className="text-2xl font-bold text-white mb-1">90%</div>
            <div className="text-xs text-cyan-200">Coverage</div>
          </div>
          <div className="flex-1 bg-cyan-500/10 rounded-lg p-3 border border-cyan-400/20">
            <div className="text-2xl font-bold text-white mb-1">10%</div>
            <div className="text-xs text-cyan-200">Issues</div>
          </div>
          <div className="flex-1 bg-cyan-500/10 rounded-lg p-3 border border-cyan-400/20">
            <div className="text-2xl font-bold text-white mb-1">120</div>
            <div className="text-xs text-cyan-200">Control</div>
          </div>
        </div>
        
        {/* Control Mapping section - using screenshot */}
        <div className="pt-6 border-t border-cyan-400/20">
          <div className="relative w-full h-40 overflow-hidden rounded-lg">
            <div className="relative" style={{ 
              height: '160%',
              marginTop: '-60%'
            }}>
              <Image
                src="/compliance-dashboard.png"
                alt="Control Mapping"
                width={600}
                height={400}
                className="w-full h-auto"
                quality={100}
                unoptimized
                style={{ 
                  objectFit: 'cover',
                  objectPosition: 'center bottom',
                  imageRendering: 'crisp-edges'
                } as React.CSSProperties}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
