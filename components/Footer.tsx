export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 backdrop-blur-sm text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Ctrl Tower</h3>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-white">
              <li><a href="/#solutions" className="hover:text-blue-300 transition">Solutions</a></li>
              <li><a href="/#pricing" className="hover:text-blue-300 transition">Pricing</a></li>
              <li><a href="/#faq" className="hover:text-blue-300 transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-white">
              <li><a href="/terms-of-service" className="hover:text-blue-300 transition">Terms of service</a></li>
              <li><a href="/privacy-policy" className="hover:text-blue-300 transition">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white">
              <li><a href="/contact" className="hover:text-blue-300 transition">Book a demo</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-white gap-4">
          <div className="text-sm">© 2025 Ctrl Tower</div>
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/company/ctrl-tower" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-400 transition">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.601v5.595z"/></svg>
            </a>
            <a href="mailto:contact@ctrltower.org" aria-label="Email" className="hover:text-blue-400 transition">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 13.065l-11.985-8.065h23.97l-11.985 8.065zm-12-7.065v14h24v-14l-12 8.065-12-8.065z"/></svg>
            </a>
            <a href="https://linktr.ee/ctrltower" target="_blank" rel="noopener noreferrer" aria-label="Linktree" className="hover:text-blue-400 transition">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="12" cy="8" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

