import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] pb-10 pt-24">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="text-base font-medium tracking-tight">Ctrl Tower</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              AI-native trust management for continuous compliance, control visibility, and
              audit-ready operations.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-eyebrow uppercase text-white/40">Product</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/#platform" className="text-white/70 transition hover:text-white">Platform</a></li>
              <li><a href="/#frameworks" className="text-white/70 transition hover:text-white">Frameworks</a></li>
              <li><a href="/#use-cases" className="text-white/70 transition hover:text-white">Use Cases</a></li>
              <li><a href="/#faq" className="text-white/70 transition hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-eyebrow uppercase text-white/40">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/terms-of-service" className="text-white/70 transition hover:text-white">Terms</a></li>
              <li><a href="/privacy-policy" className="text-white/70 transition hover:text-white">Privacy</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 text-eyebrow uppercase text-white/40">Connect</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="mailto:contact@ctrltower.org" className="text-white/70 transition hover:text-white">contact@ctrltower.org</a></li>
              <li>
                <a href="https://www.linkedin.com/company/ctrl-tower" target="_blank" rel="noopener noreferrer" className="text-white/70 transition hover:text-white">LinkedIn</a>
              </li>
              <li>
                <a href="https://linktr.ee/ctrltower" target="_blank" rel="noopener noreferrer" className="text-white/70 transition hover:text-white">Linktree</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-white/40 md:mt-16 md:flex-row">
          <div>© {new Date().getFullYear()} Ctrl Tower</div>
          <div>Built for continuous trust operations.</div>
        </div>
      </Container>
    </footer>
  );
}
