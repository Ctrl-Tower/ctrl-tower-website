export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-950 via-blue-800 to-blue-400">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">
          About Us
        </h2>
        <p className="text-xl text-center text-gray-300 mb-16 max-w-3xl mx-auto">
          We're building the future of automated compliance
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              Control Tower was founded with a simple mission: make compliance accessible to every business, 
              regardless of size. We believe that security and compliance shouldn't require a full team of experts 
              or break the bank. Our AI-powered platform automates the complex, time-consuming work of staying 
              compliant with SOC 2, GDPR, ISO 27001, and more.
            </p>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Why We Built This</h3>
            <p className="text-gray-300 leading-relaxed">
              After years of struggling with manual compliance processes, we realized there had to be a better way. 
              Control Tower combines cutting-edge AI with deep compliance expertise to help businesses stay audit-ready 
              without the overhead. We're not just another compliance tool—we're your automated compliance team.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Our Story</h3>
          <div className="max-w-4xl mx-auto bg-gray-900/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-gray-700/50">
            <p className="text-gray-300 leading-relaxed text-lg">
              Control Tower started when our founders experienced firsthand how difficult and expensive compliance 
              can be for growing companies. Traditional solutions required extensive manual work, dedicated teams, 
              and significant time investment. We set out to change that.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg mt-6">
              Today, Control Tower helps businesses of all sizes automate their compliance journey, from initial 
              assessment to audit-ready reports. We're proud to be making compliance accessible to everyone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
