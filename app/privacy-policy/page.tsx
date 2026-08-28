import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { absoluteUrl, siteName } from '@/lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the Ctrl Tower website and platform.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: `Privacy Policy | ${siteName}`,
    description: 'Privacy Policy for the Ctrl Tower website and platform.',
    url: absoluteUrl('/privacy-policy'),
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen relative bg-ink">
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto relative z-10 text-white">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
          <p className="mb-4 text-white">Effective date: December 2, 2025</p>
          <p className="mb-8">This Privacy Policy describes our policies and procedures regarding the collection, use, and disclosure of your information when you use the Ctrl Tower website, applications, and related services (collectively, the "Service"), and tells you about your privacy rights and how the law protects you. By accessing or using the Service, you agree to the collection and use of information in accordance with this Privacy Policy.</p>

          <ol className="space-y-6 list-decimal list-inside text-lg pl-6" style={{ counterReset: 'section' }}>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">1.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Information We Collect</h2>
                <p>We collect information to provide and improve the Service. This includes:</p>
                <ul className="list-disc list-inside ml-6 mt-2">
                  <li><span className="font-semibold">Information You Provide:</span> Name, email address, professional details, company or team affiliation, billing and payment information, communication preferences, or survey responses.</li>
                  <li><span className="font-semibold">Information We Collect Automatically:</span> IP address, device identifiers, browser type, language, operating system, pages viewed, time spent, referring URLs, usage and diagnostic data.</li>
                  <li><span className="font-semibold">Information from Integrations or Third Parties:</span> If you connect Ctrl Tower to other services, we may receive information from those services in accordance with your permissions and their policies.</li>
                </ul>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">2.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">How We Use Information</h2>
                <ul className="list-disc list-inside ml-6 mt-2">
                  <li>Operate and maintain the Service</li>
                  <li>Communicate with you about updates, support, or research activity</li>
                  <li>Improve functionality, user experience, and content accuracy</li>
                  <li>Analyze usage trends to maintain security and performance</li>
                  <li>Process billing, payments, and account management</li>
                  <li>Comply with legal or regulatory obligations</li>
                  <li>Use aggregated, non-identifiable data for research, analytics, and benchmarking</li>
                </ul>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">3.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">How We Share Information</h2>
                <p>We do not sell personal data. We may share limited information in the following cases:</p>
                <ul className="list-disc list-inside ml-6 mt-2">
                  <li><span className="font-semibold">Service Providers:</span> Vendors who assist with hosting, analytics, payment processing, or communications.</li>
                  <li><span className="font-semibold">Business Transfers:</span> As part of a merger, acquisition, or sale of assets, provided that new owners honor this Policy.</li>
                  <li><span className="font-semibold">Legal Requirements:</span> To comply with law, regulation, or valid legal process.</li>
                  <li><span className="font-semibold">Consent:</span> When you explicitly authorize us to share your data.</li>
                </ul>
                <p>All third parties are bound by confidentiality and data-protection obligations consistent with this Policy.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">4.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Cookies & Tracking Technologies</h2>
                <p>Ctrl Tower uses cookies and similar technologies to keep you signed in, remember preferences, understand usage patterns, and measure website performance. You can control or disable cookies through your browser settings, but some Service features may not function correctly without them.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">5.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Data Retention</h2>
                <p>We retain personal data only as long as necessary to provide the Service, comply with obligations, or resolve disputes. When data is no longer needed, we securely delete or anonymize it.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">6.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Data Security</h2>
                <p>We use technical and organizational measures to protect information, including encryption, access controls, and monitoring systems. However, no online service is completely secure; you share information with that understanding.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">7.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Your Rights and Choices</h2>
                <p>Depending on your location, you may have rights to access or request a copy of your personal data, correct inaccurate information, delete your data ("right to be forgotten"), restrict or object to certain processing, and withdraw consent for marketing communications. You can exercise these rights by contacting us at <a href="mailto:support@ctrltower.org" className="text-blue-400 underline">support@ctrltower.org</a>. We may verify your identity before processing such requests.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">8.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">International Data Transfers</h2>
                <p>Your data may be processed in countries outside your residence where data-protection laws may differ. When we transfer data internationally, we apply appropriate safeguards such as Standard Contractual Clauses or equivalent legal mechanisms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">9.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Children’s Privacy</h2>
                <p>Ctrl Tower does not knowingly collect or process personal information from individuals under 16. If you believe a minor has provided us personal data, please contact us to remove it.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">10.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Changes to This Policy</h2>
                <p>We may update this Privacy Policy from time to time. If we make significant changes, we will notify you by email or in-app notice. The “Last updated” date at the top of this page indicates the latest revision. By continuing to use Ctrl Tower after updates, you agree to the new terms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">11.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
                <p>For questions or requests related to privacy, contact us at: <a href="mailto:support@ctrltower.org" className="text-blue-400 underline">support@ctrltower.org</a></p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <Footer />
    </main>
  );
}
