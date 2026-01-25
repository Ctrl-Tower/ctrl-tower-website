export default function Features() {
  const features = [
    {
      title: 'AI-Powered Scanning',
      description: 'Automatically scans system configurations, policy documents, and organizational inputs to identify compliance gaps.',
    },
    {
      title: 'Auto-Fix Generation',
      description: 'Generates proposed fixes for misconfigurations with human-in-the-loop approval before implementation.',
    },
    {
      title: 'Evidence Collection',
      description: 'Automatically collects logs, screenshots, chat history, and settings as audit-ready evidence.',
    },
    {
      title: 'Audit-Ready Reports',
      description: 'Compiles comprehensive reports with full audit trails, ready for auditor sign-off.',
    },
  ];

  return (
    <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-blue-800 to-blue-400">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">
          Built for automated compliance
        </h2>
        <p className="text-xl text-center text-white mb-16 max-w-3xl mx-auto">
          Every feature ensures your business stays compliant, secure, and audit-ready across all frameworks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-blue-950/30 backdrop-blur-sm p-8 rounded-xl shadow-sm hover:shadow-xl transition-all group"
            >
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-950/40 to-blue-950/30 backdrop-blur-sm p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-4">
            Understand your compliance status
          </h3>
          <p className="text-white mb-6">
            See how your systems, policies, and practices align with SOC 2, ISO 27001, HIPAA, and other frameworks in real time.
          </p>
          <div className="bg-gradient-to-br from-blue-950/40 to-blue-800/40 rounded-lg p-8 h-64 flex items-center justify-center">
            <p className="text-white">Dashboard visualization</p>
          </div>
        </div>
      </div>
    </section>
  );
}

