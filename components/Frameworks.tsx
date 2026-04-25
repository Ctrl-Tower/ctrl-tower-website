"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

const frameworks = [
  { id: "soc2", name: "SOC 2", logo: "/soc2-logo-clean.png", url: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2", blurb: "Trust Services Criteria" },
  { id: "iso", name: "ISO 27001", logo: "/iso27001-logo.png", url: "https://www.iso.org/standard/27001", blurb: "Information security management" },
  { id: "gdpr", name: "GDPR", logo: "/gdpr-logo.png", url: "https://gdpr-info.eu/", blurb: "EU data protection" },
  { id: "hipaa", name: "HIPAA", logo: "/hipaa-logo.png", url: "https://www.hhs.gov/hipaa", blurb: "Protected health info" },
  { id: "nist", name: "NIST", logo: "/nist-logo.png", url: "https://www.nist.gov/", blurb: "CSF & 800-53 controls" },
  { id: "pci", name: "PCI DSS", logo: "/pci-dss-logo.png", url: "https://www.pcisecuritystandards.org/", blurb: "Payment card security" },
];

const automation: Record<string, { area: string; what: string }[]> = {
  soc2: [
    { area: "Logical access", what: "Identity evidence, role attestations, and approval records attached to the same control lineage." },
    { area: "Change management", what: "Pull requests, tickets, and implementation approvals tied to the control instead of exported later." },
    { area: "Monitoring", what: "Exceptions and drift events surfaced against ongoing control health, not just audit snapshots." },
    { area: "Incident response", what: "Response artifacts and postmortem evidence remain queryable by control and time window." },
  ],
  iso: [
    { area: "Asset inventory", what: "System assets, owners, and evidence sources tied to the relevant ISMS control implementation." },
    { area: "Risk treatment", what: "Annex A coverage tracked from policy through operational evidence and exception handling." },
    { area: "Supplier security", what: "Vendor artifacts, due diligence, and approvals collected with review history preserved." },
    { area: "Internal audit", what: "Clause-oriented exports generated from the same live evidence model used day to day." },
  ],
  gdpr: [
    { area: "Data mapping", what: "Evidence for systems, processors, and controls kept visible against the privacy operating model." },
    { area: "DSAR workflow", what: "Requests and approvals can be routed with supporting evidence still linked to the control context." },
    { area: "Accountability", what: "Policies, ownership, and enforcement records stay attached to the operational control record." },
    { area: "Breach response", what: "Notification workflows can reference the same incident and evidence lineage already in the platform." },
  ],
  hipaa: [
    { area: "PHI inventory", what: "System inventories and ownership records show where sensitive workflows exist and who is responsible." },
    { area: "BAA tracking", what: "Vendor agreements and review evidence remain tied to the supplier security control set." },
    { area: "Audit logs", what: "Control evidence for access review and monitoring remains continuously available, not reassembled on request." },
    { area: "Administrative safeguards", what: "Approvals, procedures, and evidence stay together across policy and operational checks." },
  ],
  nist: [
    { area: "CSF mapping", what: "Functions and categories inherit from one control model instead of separate spreadsheet translations." },
    { area: "800-53 controls", what: "Implementation evidence and operator approvals can be queried by control family and requirement." },
    { area: "POA&M", what: "Open findings, owners, and remediation decisions remain connected to the originating control gap." },
    { area: "Continuous monitoring", what: "Teams can see which controls are healthy, stale, or degraded without waiting on the next cycle." },
  ],
  pci: [
    { area: "CDE scoping", what: "Scope artifacts, diagrams, and owners stay linked to the controls that rely on them." },
    { area: "Quarterly scans", what: "Results can be preserved as live evidence with timestamps and remediation follow-through." },
    { area: "Segmentation", what: "Control status and supporting diagrams remain accessible to both operators and assessors." },
    { area: "Assessment prep", what: "Evidence exports can be assembled from the same tracked control set rather than a parallel prep process." },
  ],
};

export default function Frameworks() {
  const [active, setActive] = useState(frameworks[0].id);
  const rows = automation[active];

  return (
    <section id="frameworks" className="relative py-section">
      <Container>
        <div className="mb-12 max-w-3xl">
          <Eyebrow>Framework coverage</Eyebrow>
          <h2 className="mt-5 text-display-lg text-balance">
            Six frameworks. <span className="font-serif italic font-normal grad-text">One</span> control model.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-white/64">
            Ctrl Tower is designed so evidence and control operations do not get rebuilt for
            every framework. One implementation can support many obligations when the mapping
            and lineage are explicit.
          </p>
        </div>
      </Container>

      <div className="relative overflow-hidden border-y border-white/[0.06] bg-surface/30 backdrop-blur-sm">
        <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink to-transparent" />
        <div className="group flex w-max animate-marquee py-8 hover:[animation-play-state:paused]">
          {[...frameworks, ...frameworks].map((f, i) => (
            <a
              key={`${f.id}-${i}`}
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-4 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-4 transition hover:border-white/20 md:mx-6"
            >
              <div className="relative h-10 w-16 flex-shrink-0 rounded-md bg-white p-1.5">
                <Image src={f.logo} alt={f.name} fill className="object-contain p-1" unoptimized sizes="64px" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{f.name}</span>
                <span className="text-xs text-white/50">{f.blurb}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <Container className="mt-20">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Operational depth</Eyebrow>
            <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">
              Framework-specific coverage
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {frameworks.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-all",
                  active === f.id
                    ? "border-white/30 bg-white text-ink"
                    : "border-white/10 bg-white/[0.04] text-white/70 hover:bg-white/[0.08] hover:text-white"
                )}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden border border-white/[0.08] bg-surface/40 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.table
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.area}
                    className={cn(
                      "border-b border-white/[0.05] transition-colors last:border-b-0",
                      "hover:bg-white/[0.03]"
                    )}
                  >
                    <td className="w-1/3 px-6 py-5 align-top">
                      <span className="mr-3 font-mono text-sm text-white/45">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-medium">{row.area}</span>
                    </td>
                    <td className="px-6 py-5 text-sm leading-relaxed text-white/65">
                      {row.what}
                    </td>
                  </tr>
                ))}
              </tbody>
            </motion.table>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
