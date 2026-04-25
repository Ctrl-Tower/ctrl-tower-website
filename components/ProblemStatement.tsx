"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Binary, ShieldAlert, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const painPoints = [
  {
    title: "Evidence lives everywhere",
    body: "Cloud configs, tickets, screenshots, docs, and approvals drift across systems faster than teams can reconcile them.",
    icon: Binary,
  },
  {
    title: "Audit readiness decays quietly",
    body: "A passed audit does not mean controls still hold. Drift accumulates between review cycles and becomes visible too late.",
    icon: ShieldAlert,
  },
  {
    title: "Remediation is disconnected",
    body: "Most tools flag gaps without helping operators route, approve, and document the fix inside the real workflow.",
    icon: AlertTriangle,
  },
];

export default function ProblemStatement() {
  return (
    <section className="relative py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Eyebrow>Why teams switch</Eyebrow>
            <h2 className="mt-5 text-display-lg text-balance">
              Trust programs fail when evidence, controls, and remediation live in{" "}
              <span className="font-serif italic font-normal grad-text">different systems.</span>
            </h2>
          </div>

          <div className="rounded-[28px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-7 shadow-glass md:p-8 lg:col-span-7">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-cyan-300/10 text-accent1">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Ctrl Tower thesis
                </p>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/72">
                  Continuous compliance is not a reporting layer. It is an operating model:
                  one control plane for system evidence, framework mapping, drift detection,
                  approval-bound remediation, and auditor-ready exports.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/[0.08] bg-surface/70 p-6 backdrop-blur-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-accent3">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-xl font-medium tracking-tight">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/62">{point.body}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
