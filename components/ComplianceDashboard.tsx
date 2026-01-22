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
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Control Mapping</h3>
          </div>
          <div className="flex gap-3 flex-wrap">
            <div className="w-12 h-12 rounded-lg bg-blue-400/30 border border-blue-300/50 flex items-center justify-center hover:bg-blue-400/40 transition">
              <span className="text-xs text-white font-medium">CA</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-600/40 border border-blue-400/50 flex items-center justify-center hover:bg-blue-600/50 transition">
              <span className="text-xs text-white font-medium">GDPR</span>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gray-500/30 border border-gray-400/50 flex items-center justify-center hover:bg-gray-500/40 transition">
              <span className="text-xs text-white font-medium text-[10px]">NIST</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-500/30 border border-blue-300/50 flex items-center justify-center hover:bg-blue-500/40 transition">
              <span className="text-xs text-white font-medium">SOC 2</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-400/30 border border-blue-300/50 flex items-center justify-center hover:bg-blue-400/40 transition">
              <span className="text-xs text-white font-medium">ISO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
