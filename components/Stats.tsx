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

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-blue-800 to-blue-400 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-12">
          Compliance has changed how businesses operate…
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-8 rounded-2xl bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 hover:shadow-lg transition">
              <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-white">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

