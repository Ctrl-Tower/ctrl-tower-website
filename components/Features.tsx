export default function Features() {
  const features = [
    {
      title: 'AI-Powered Scanning',
      description: 'Automatically scans system configurations, policy documents, and organizational inputs to identify compliance gaps.',
      icon: '🔍',
    },
    {
      title: 'Auto-Fix Generation',
      description: 'Generates proposed fixes for misconfigurations with human-in-the-loop approval before implementation.',
      icon: '🪄',
    },
    {
      title: 'Evidence Collection',
      description: 'Automatically collects logs, screenshots, chat history, and settings as audit-ready evidence.',
      icon: '📄',
    },
    {
      title: 'Audit-Ready Reports',
      description: 'Compiles comprehensive reports with full audit trails, ready for auditor sign-off.',
      icon: '📊',
    },
  ];

  return (
    <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-800/50 to-gray-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">
          Built for automated compliance
        </h2>
        <p className="text-xl text-center text-gray-400 mb-16 max-w-3xl mx-auto">
          Every feature ensures your business stays compliant, secure, and audit-ready across all frameworks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50 hover:shadow-xl hover:border-blue-600/50 transition-all group"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-gray-900/90 to-blue-950/30 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700/50">
          <h3 className="text-2xl font-bold text-white mb-4">
            Understand your compliance status
          </h3>
          <p className="text-gray-400 mb-6">
            See how your systems, policies, and practices align with SOC 2, ISO 27001, HIPAA, and other frameworks in real time.
          </p>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-8 h-64 flex items-center justify-center border border-gray-700/50">
            <p className="text-gray-400">Dashboard visualization</p>
          </div>
        </div>
      </div>
    </section>
  );
}

