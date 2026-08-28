import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { absoluteUrl, siteName } from '@/lib/site';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for the Ctrl Tower website and platform.',
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
    title: `Terms of Service | ${siteName}`,
    description: 'Terms of Service for the Ctrl Tower website and platform.',
    url: absoluteUrl('/terms-of-service'),
  },
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen relative bg-ink">
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto relative z-10 text-white">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8">Terms of Service</h1>
          <p className="mb-4 text-white">Effective date: December 2, 2025</p>
          <p className="mb-8">Welcome to Ctrl Tower. These Terms of Service ("Terms") govern your access to and use of Ctrl Tower’s website, platform, and related services (collectively, the "Service"), operated by Ctrl Tower ("Ctrl Tower", "we", "our", or "us"). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, you must not use the Service.</p>

          <ol className="space-y-6 list-decimal list-inside text-lg pl-6" style={{ counterReset: 'section' }}>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">1.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Eligibility</h2>
                <p>You must be at least 18 years old and legally able to enter into a binding contract. By using the Service, you represent and warrant that you meet these requirements.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">2.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Account & Access</h2>
                <p>To use certain features, you may be required to create an account. You agree to provide accurate and current information, maintain the confidentiality of your credentials, and accept responsibility for all activities under your account. Ctrl Tower reserves the right to suspend or terminate access if it detects activity that compromises account integrity or the security of the Service.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">3.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Subscriptions and Payments</h2>
                <p>Some Service features may require a paid subscription. Subscription terms, pricing, and billing cycles are disclosed at the time of purchase. By subscribing, you authorize Ctrl Tower (and our designated payment processor) to charge your selected payment method. Subscriptions renew automatically unless cancelled before the renewal date. Except as required by law, payments are non-refundable.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">4.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Intellectual Property</h2>
                <p>All software, documentation, and content made available through the Service are owned by or licensed to Ctrl Tower and protected by intellectual property laws. You retain ownership of content or data you provide through the Service. By submitting content, you grant Ctrl Tower a limited, non-exclusive, worldwide license to host, process, and display that content solely to operate and improve the Service.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">5.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Privacy and Data Use</h2>
                <p>Your use of the Service is also governed by our <a href="/privacy-policy" className="text-blue-400 underline">Privacy Policy</a>, which describes how we collect, use, and safeguard your information. By using the Service, you consent to the data practices described therein.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">6.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Service Reliability</h2>
                <p>Ctrl Tower aims to maintain continuous and reliable access to the Service. However, we do not guarantee uninterrupted availability. We may modify, suspend, or discontinue any part of the Service without prior notice when necessary for maintenance, security, or legal compliance.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">7.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Third-Party Services</h2>
                <p>The Service may integrate with or depend on third-party applications or APIs. Ctrl Tower is not responsible for the content, policies, or performance of those third parties. Your use of them is governed by their respective terms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">8.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Disclaimers</h2>
                <p>The Service is provided on an "as is" and "as available" basis. Ctrl Tower makes no warranties, express or implied, regarding the Service, including but not limited to merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee that the Service will be error-free or uninterrupted.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">9.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Limitations of Liability</h2>
                <p>To the maximum extent permitted by law, Ctrl Tower will not be liable for any indirect, incidental, or consequential damages, including lost profits, data, or goodwill, arising out of your use of the Service. Our total aggregate liability shall not exceed the amount paid to Ctrl Tower for the Service during the twelve (12) months preceding the event giving rise to the claim.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">10.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Indemnity</h2>
                <p>You agree to defend, indemnify, and hold harmless Ctrl Tower and its affiliates, officers, and employees from any claims, damages, or expenses arising from your use of the Service or your violation of these Terms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">11.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Termination</h2>
                <p>You may stop using the Service at any time. Ctrl Tower may suspend or terminate your access if you breach these Terms or if required by law. Upon termination, your right to use the Service immediately ceases.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">12.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Governing Laws</h2>
                <p>These Terms are governed by and construed under the laws of the State of California, United States, without regard to its conflict of law principles. You agree to submit to the exclusive jurisdiction of the courts located in San Francisco, California for any disputes arising out of or related to these Terms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">13.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Amendments</h2>
                <p>Ctrl Tower may revise these Terms periodically. The date of the most recent update will always appear at the top of this document. Continued use of the Service following any change constitutes acceptance of the revised Terms.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">14.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Contact</h2>
                <p>You may contact us at: <a href="mailto:support@ctrltower.org" className="text-blue-400 underline">support@ctrltower.org</a></p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">15.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Entire Agreement</h2>
                <p>These Terms, together with the Privacy Policy and any additional agreements expressly incorporated by reference, constitute the entire agreement between you and Ctrl Tower. They supersede all prior communications or understandings relating to the Service.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 mb-2">
              <span className="text-2xl font-bold text-blue-400 min-w-[2.5rem] flex-shrink-0 flex items-center justify-center">16.</span>
              <div>
                <h2 className="text-2xl font-semibold mb-2">Severability</h2>
                <p>If any part of these Terms is found unenforceable, that provision will be limited or removed to the minimum extent necessary, and the remainder will remain in full effect.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <Footer />
    </main>
  );
}
