export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-blue-800 to-blue-400">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">
          Pricing
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          Choose the plan that fits your compliance needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pricing cards will go here */}
          <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Starter</h3>
            <p className="text-gray-400 mb-6">Perfect for small teams getting started with compliance</p>
            <div className="text-4xl font-bold text-white mb-8">
              <span className="text-2xl">$</span>99
              <span className="text-lg text-gray-400">/month</span>
            </div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Basic compliance scanning</li>
              <li>✓ Up to 3 frameworks</li>
              <li>✓ Email support</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-blue-600 transition">
              Get Started
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/20 backdrop-blur-sm p-8 rounded-xl shadow-lg border-2 border-cyan-400/50 relative">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
              Popular
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Professional</h3>
            <p className="text-gray-300 mb-6">For growing businesses with multiple compliance requirements</p>
            <div className="text-4xl font-bold text-white mb-8">
              <span className="text-2xl">$</span>299
              <span className="text-lg text-gray-400">/month</span>
            </div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Advanced compliance scanning</li>
              <li>✓ All frameworks included</li>
              <li>✓ Auto-fix recommendations</li>
              <li>✓ Priority support</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-blue-600 transition">
              Get Started
            </button>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Enterprise</h3>
            <p className="text-gray-400 mb-6">For large organizations with complex compliance needs</p>
            <div className="text-4xl font-bold text-white mb-8">
              <span className="text-2xl">Custom</span>
            </div>
            <ul className="space-y-3 text-gray-300 mb-8">
              <li>✓ Everything in Professional</li>
              <li>✓ Custom integrations</li>
              <li>✓ Dedicated account manager</li>
              <li>✓ SLA guarantees</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
