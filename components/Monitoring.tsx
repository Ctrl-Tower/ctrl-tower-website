"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import GradientBorder from "@/components/ui/GradientBorder";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const metrics = [
  { label: "Controls monitored", value: 348, suffix: "" },
  { label: "Evidence auto-collected", value: 12400, suffix: "+" },
  { label: "Mean time to remediation", value: 47, suffix: " min" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    if (reduced) {
      ref.current.textContent = to.toLocaleString() + suffix;
      return;
    }
    if (!inView) return;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(obj.v).toLocaleString() + suffix;
      },
    });
    return () => {
      tween.kill();
    };
  }, [inView, to, suffix, reduced]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Monitoring() {
  return (
    <section id="monitoring" className="relative py-section">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Eyebrow>Continuous monitoring</Eyebrow>
            <h2 className="mt-5 text-display-lg text-balance">
              Compliance isn&apos;t a deadline. It&apos;s a <span className="font-serif italic font-normal grad-text">state.</span>
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed text-pretty">
              Certification is day one. Ctrl Tower keeps you compliant every day after — drift detection, evidence refresh, auditor-ready posture at all times.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {metrics.map((m) => (
                <li key={m.label}>
                  <GradientBorder rounded="rounded-xl">
                    <div className="p-4 sm:p-5">
                      <div className="text-3xl md:text-4xl font-medium tracking-tight">
                        <CountUp to={m.value} suffix={m.suffix} />
                      </div>
                      <div className="mt-2 text-xs text-white/55 leading-snug">
                        {m.label}
                      </div>
                    </div>
                  </GradientBorder>
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="absolute -inset-10 bg-grad-radial-accent opacity-50 blur-3xl pointer-events-none" />
            <GradientBorder rounded="rounded-3xl">
              <div className="relative p-2 sm:p-3">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src="/compliance-dashboard.webp"
                    alt="Compliance dashboard"
                    fill
                    sizes="(min-width:1024px) 60vw, 100vw"
                    className="object-cover object-top"
                    unoptimized
                  />
                  {/* Pulse ring overlay */}
                  <div className="pointer-events-none absolute top-6 right-6">
                    <div className="relative h-3 w-3">
                      <span className="absolute inset-0 rounded-full bg-accent3 animate-pulseRing" />
                      <span className="absolute inset-0 rounded-full bg-accent3" />
                    </div>
                  </div>
                </div>
              </div>
            </GradientBorder>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
