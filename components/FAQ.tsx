"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

const faqs = [
  {
    q: "How does Ctrl Tower handle sensitive data and evidence?",
    a: "The platform story is built around controlled evidence lineage, ownership, and audit history. The homepage now emphasizes a bounded operating layer for security and GRC teams instead of vague automation claims.",
  },
  {
    q: "Does it modify infrastructure automatically?",
    a: "No silent mutation is implied. Recommended actions are approval-bound so operators review changes in context before anything is applied.",
  },
  {
    q: "Which frameworks does it support?",
    a: "The homepage consistently positions Ctrl Tower around shared control operations across SOC 2, ISO 27001, GDPR, HIPAA, NIST, and PCI DSS, with one evidence and mapping model spanning those obligations.",
  },
  {
    q: "Does Ctrl Tower replace auditors?",
    a: "No. Ctrl Tower is presented as the operating system that makes auditors easier to work with by preserving lineage, approvals, and evidence quality. Certification remains a separate third-party process.",
  },
  {
    q: "How is this different from audit-prep or checklist tooling?",
    a: "Audit-prep tools are typically optimized for collection and export at the end of the cycle. Ctrl Tower is positioned as a continuous control plane for evidence, mapping, monitoring, remediation, and export from the same record.",
  },
  {
    q: "What integrations should buyers expect?",
    a: "The homepage now sets expectations around the systems where evidence and ownership already live: cloud, identity, docs, ticketing, and workflow tools, without overclaiming unsupported connectors.",
  },
];

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center">
      <span className="absolute h-px w-3.5 bg-white/70 transition-transform duration-300" />
      <span
        className={cn(
          "absolute h-px w-3.5 bg-white/70 transition-transform duration-300",
          open ? "rotate-0" : "rotate-90"
        )}
      />
    </span>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-section">
      <Container size="narrow" className="!max-w-3xl">
        <div className="mb-14">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 text-display-lg text-balance">
            Questions, <span className="font-serif italic font-normal grad-text">answered.</span>
          </h2>
        </div>

        <div className="border-t border-white/[0.08]">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q} className="border-b border-white/[0.08]">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                >
                  <span
                    className={cn(
                      "text-base font-medium tracking-tight transition-colors md:text-lg",
                      open ? "text-white" : "text-white/85 hover:text-white"
                    )}
                  >
                    {f.q}
                  </span>
                  <PlusIcon open={open} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 leading-relaxed text-white/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
