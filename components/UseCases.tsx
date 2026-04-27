"use client";

import { motion } from "framer-motion";
import { FileSearch, LockKeyhole, Network, ShieldHalf } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const cards = [
  {
    title: "Security teams",
    body: "Keep control health visible across cloud, identity, and vendor surface area without turning audit prep into manual status collection.",
    bullets: ["Control drift surfaced early", "Evidence tied to the system of record"],
    icon: LockKeyhole,
  },
  {
    title: "GRC teams",
    body: "Map one operating model to multiple frameworks, route evidence requests, and ship exports auditors can actually work from.",
    bullets: ["Cross-framework control mapping", "Approval and exception history preserved"],
    icon: ShieldHalf,
  },
  {
    title: "Platform and engineering",
    body: "Review proposed fixes in context, approve only what should change, and keep the audit trail attached to the implementation decision.",
    bullets: ["Human approval before mutation", "Remediation linked to tickets and owners"],
    icon: Network,
  },
  {
    title: "Auditor collaboration",
    body: "Give auditors a cleaner evidence path with lineage, timestamps, and source references instead of stitched-together exports from six tools.",
    bullets: ["Fewer back-and-forth evidence requests", "Readable control-by-control exports"],
    icon: FileSearch,
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="relative pt-12 pb-section">
      <Container>
        <div className="mb-14 max-w-3xl">
          <Eyebrow>Built for modern trust programs</Eyebrow>
          <h2 className="mt-5 text-display-lg text-balance">
            One platform for the teams that own risk management, audit readiness, and{" "}
            <span className="font-serif italic font-normal grad-text">security posture.</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {cards.slice(0, 3).map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-white/[0.12] pt-6"
              >
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.02] text-accent1">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-xl font-medium tracking-tight">{card.title}</h3>
                </div>

                <p className="mt-5 leading-relaxed text-white/66">{card.body}</p>

                <ul className="mt-6 space-y-2 text-sm text-white/74">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent3" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-6">
          <p className="text-sm uppercase tracking-[0.18em] text-white/40">Auditor collaboration</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/64">
            Give auditors a cleaner evidence path with lineage, timestamps, and source references instead of stitched-together exports from six tools.
          </p>
        </div>
      </Container>
    </section>
  );
}
