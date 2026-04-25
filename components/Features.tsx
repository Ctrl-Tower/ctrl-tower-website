"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Activity,
  Binary,
  FileCheck2,
  FileStack,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

type Cell = {
  title: string;
  body: string;
  icon: LucideIcon;
  span?: string;
  hero?: boolean;
};

const cells: Cell[] = [
  {
    title: "Continuous monitoring",
    body: "Control health refreshes against live systems so operators can see what is healthy, stale, or degraded between audits.",
    icon: Activity,
  },
  {
    title: "Evidence automation",
    body: "Configs, docs, tickets, screenshots, and approvals are gathered into the same evidence chain instead of scattered across tools.",
    icon: FileStack,
  },
  {
    title: "Control mapping",
    body: "A single implementation can be expressed across multiple frameworks without rebuilding the narrative for each one.",
    icon: Binary,
  },
  {
    title: "Remediation workflows",
    body: "Findings can move from surfaced gap to assigned action with the source evidence and ownership context still attached.",
    icon: Workflow,
  },
  {
    title: "Auditor-ready reporting",
    body: "Exports are generated from the operating record, with timestamps, lineage, and operator history intact.",
    icon: FileCheck2,
  },
  {
    title: "Safe automation by default",
    body: "Default posture is read-only. Recommended changes stay approval-bound so teams control when anything mutates.",
    icon: UserCheck,
  },
];

export default function Features() {
  return (
    <section id="solutions" className="relative py-section">
      <Container>
        <div className="mb-16 max-w-3xl">
          <Eyebrow>Capabilities</Eyebrow>
          <h2 className="mt-5 text-display-lg text-balance">
            The platform surface area security and GRC teams actually need to{" "}
            <span className="font-serif italic font-normal grad-text">operate trust.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-2">
          {cells.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.05 }}
                className={cn(
                  "group relative border-b border-white/[0.08] pb-7"
                )}
              >
                <div className="relative flex h-full flex-col">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-white/[0.06] bg-white/[0.02] text-accent1">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="text-xl font-medium tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 text-pretty">{c.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
