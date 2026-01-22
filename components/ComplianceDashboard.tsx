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
        
        {/* Control Mapping section */}
        <div className="pt-6 border-t border-cyan-400/20">
          <div className="flex items-start gap-4">
            {/* Left Column: Control Mapping text and NIST */}
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-blue-900 leading-tight">
                Control<br />Mapping
              </h3>
              {/* NIST 800-53 */}
              <div className="w-12 h-12 rounded-lg bg-gray-200 flex flex-col items-center justify-center border border-gray-300">
                <span className="text-black text-[10px] font-bold leading-tight">NIST</span>
                <span className="text-black text-[7px] leading-tight">800-53</span>
              </div>
            </div>
            
            {/* Right Column: Icons in 2x2 grid */}
            <div className="grid grid-cols-2 gap-2 flex-1">
              {/* Top-left: California */}
              <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center border border-blue-300">
                <svg viewBox="0 0 100 120" className="w-8 h-10">
                  {/* California state silhouette - more accurate shape */}
                  <path 
                    d="M 15 5 
                       L 20 8 L 25 12 L 30 18 L 35 25 L 40 32 L 45 40 L 50 48 L 55 55 L 60 62 L 65 68 L 70 73 L 75 77 L 80 80 L 85 82 L 88 83 L 90 84 L 92 85 L 93 86 L 92 88 L 90 90 L 88 92 L 85 94 L 80 96 L 75 98 L 70 100 L 65 102 L 60 104 L 55 106 L 50 108 L 45 110 L 40 112 L 35 114 L 30 115 L 25 116 L 20 117 L 15 115 L 12 112 L 10 108 L 8 103 L 7 98 L 8 92 L 10 85 L 12 78 L 15 70 L 18 62 L 20 55 L 22 48 L 20 40 L 18 32 L 15 25 L 12 18 L 10 12 L 8 8 L 7 5 Z" 
                    fill="#1e40af" 
                    opacity="0.9"
                  />
                </svg>
              </div>
              
              {/* Top-right: GDPR with yellow stars border */}
              <div className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center relative">
                {/* Yellow stars border - 12 stars around the circle */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 48 48">
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30) * (Math.PI / 180);
                    const radius = 20;
                    const x = 24 + radius * Math.cos(angle);
                    const y = 24 + radius * Math.sin(angle);
                    return (
                      <text
                        key={i}
                        x={x}
                        y={y}
                        fontSize="6"
                        fill="#fbbf24"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        ★
                      </text>
                    );
                  })}
                </svg>
                <div className="relative z-10 flex items-center gap-0.5">
                  <span className="text-yellow-400 text-[8px]">★</span>
                  <span className="text-white text-[9px] font-bold">GDPR</span>
                  <span className="text-yellow-400 text-[8px]">★</span>
                </div>
              </div>
              
              {/* Bottom-left: SOC 2 AICPA */}
              <div className="w-12 h-12 rounded-full bg-blue-300 flex flex-col items-center justify-center border border-blue-400">
                <span className="text-white text-[9px] font-bold leading-tight">SOC 2</span>
                <span className="text-white text-[6px] leading-tight">AICPA</span>
              </div>
              
              {/* Bottom-right: ISO with globe */}
              <div className="w-12 h-12 rounded-lg bg-gray-200 flex flex-col items-center justify-center border border-gray-300">
                <svg viewBox="0 0 20 20" className="w-4 h-4 mb-0.5">
                  {/* Globe icon with latitude/longitude lines */}
                  <circle cx="10" cy="10" r="8" stroke="#1e40af" strokeWidth="1.2" fill="none" />
                  {/* Latitude lines */}
                  <ellipse cx="10" cy="10" rx="8" ry="2.5" stroke="#1e40af" strokeWidth="0.8" fill="none" />
                  <ellipse cx="10" cy="10" rx="8" ry="5" stroke="#1e40af" strokeWidth="0.8" fill="none" />
                  {/* Longitude lines */}
                  <line x1="2" y1="10" x2="18" y2="10" stroke="#1e40af" strokeWidth="0.8" />
                  <line x1="10" y1="2" x2="10" y2="18" stroke="#1e40af" strokeWidth="0.8" />
                </svg>
                <span className="text-blue-900 text-[9px] font-bold">ISO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
