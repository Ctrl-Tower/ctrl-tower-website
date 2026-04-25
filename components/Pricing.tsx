"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import GradientBorder from "@/components/ui/GradientBorder";
import { cn } from "@/lib/cn";

type Plan = {
  name: string;
  blurb: string;
  monthly: number | null;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    blurb: "For small teams getting compliant for the first time.",
    monthly: 99,
    features: ["Compliance scanning", "Up to 3 frameworks", "Email support"],
    cta: "Get started",
    href: "/contact",
  },
  {
    name: "Professional",
    blurb: "Multi-framework programs with continuous monitoring.",
    monthly: 299,
    features: [
      "Everything in Starter",
      "All frameworks",
      "Auto-fix recommendations",
      "Continuous monitoring",
      "Priority support",
    ],
    cta: "Start Pro",
    href: "/contact",
    featured: true,
  },
  {
    name: "Enterprise",
    blurb: "Custom integrations, dedicated support, SLAs.",
    monthly: null,
    features: ["Everything in Pro", "Custom integrations", "Dedicated CSM", "SLA guarantees"],
    cta: "Contact sales",
    href: "/contact",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  const price = (m: number | null) => {
    if (m == null) return null;
    return annual ? Math.round(m * 0.8) : m;
  };

  return (
    <section id="pricing" className="relative py-section">
      <Container>
        <div className="mb-12 flex flex-col items-center text-center gap-5">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="text-display-lg text-balance max-w-2xl">
            Pay for outcomes. <span className="font-serif italic font-normal grad-text">Not</span> seats.
          </h2>
          <p className="text-white/60 max-w-xl">
            Start small, scale with your audit calendar. Annual saves 20%.
          </p>

          <div className="relative inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1 mt-2">
            <span
              className={cn(
                "absolute top-1 bottom-1 left-1 rounded-full bg-white transition-all duration-500 ease-out",
                annual ? "translate-x-[88px] w-[88px]" : "translate-x-0 w-[88px]"
              )}
            />
            <button
              onClick={() => setAnnual(false)}
              className={cn("relative z-10 px-5 py-1.5 text-sm w-[88px] transition-colors", !annual ? "text-ink" : "text-white/70")}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn("relative z-10 px-5 py-1.5 text-sm w-[88px] transition-colors", annual ? "text-ink" : "text-white/70")}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {plans.map((p, i) => {
            const cardInner = (
              <div className="flex h-full flex-col rounded-2xl bg-surface/80 backdrop-blur-sm p-7 md:p-8">
                {p.featured && (
                  <span className="self-start mb-4 inline-flex items-center gap-1.5 rounded-full bg-grad-accent text-ink text-xs font-medium px-2.5 py-1">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-medium tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{p.blurb}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  {p.monthly == null ? (
                    <span className="text-4xl font-medium tracking-tight">Custom</span>
                  ) : (
                    <>
                      <span className="text-5xl font-medium tracking-tight">${price(p.monthly)}</span>
                      <span className="text-sm text-white/50">/mo</span>
                    </>
                  )}
                </div>

                <ul className="mt-7 space-y-3 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                      <Check className="h-4 w-4 mt-0.5 text-accent1 flex-shrink-0" strokeWidth={2} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    href={p.href}
                    variant={p.featured ? "primary" : "ghost"}
                    size="md"
                    arrow
                    className="w-full"
                  >
                    {p.cta}
                  </Button>
                </div>
              </div>
            );

            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
                className="h-full"
              >
                {p.featured ? (
                  <GradientBorder className="h-full" rounded="rounded-[18px]" innerClassName="bg-transparent">
                    {cardInner}
                  </GradientBorder>
                ) : (
                  <div className="h-full rounded-2xl border border-white/[0.08]">{cardInner}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
