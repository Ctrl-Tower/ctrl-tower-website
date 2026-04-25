"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    title: "Connect systems and evidence",
    body: "Ingest cloud posture, identity context, tickets, docs, policies, and screenshots into one operating layer.",
    img: "/integrations.png",
  },
  {
    n: "02",
    title: "Map controls across frameworks",
    body: "Translate one implementation into the requirements that matter for SOC 2, ISO 27001, HIPAA, GDPR, NIST, and PCI DSS.",
    img: "/frameworks.png",
  },
  {
    n: "03",
    title: "Detect drift and control gaps",
    body: "Continuously surface what changed, what evidence is stale, and which controls are falling out of a defensible state.",
    img: "/gaps.png",
  },
  {
    n: "04",
    title: "Review and approve remediation",
    body: "Queue recommended actions with human approval gates so nothing mutates your stack without operator sign-off.",
    img: "/tasks.png",
  },
  {
    n: "05",
    title: "Export with lineage intact",
    body: "Ship auditor-ready artifacts with source references, timestamps, and approval history already attached.",
    img: "/compliancestatement.png",
  },
];

export default function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const railRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      const total = steps.length;

      const st = ScrollTrigger.create({
        trigger: stickyRef.current!,
        start: "top top+=112",
        end: () => `+=${window.innerHeight * (total - 1) * 1.05}`,
        pin: stickyRef.current!,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.floor(self.progress * total + 0.0001));
          setActive(idx);
          if (railRef.current) {
            railRef.current.style.transform = `scaleY(${self.progress})`;
          }
          imageRefs.current.forEach((el, i) => {
            if (!el) return;
            const visible = i === idx;
            gsap.to(el, {
              autoAlpha: visible ? 1 : 0,
              y: visible ? 0 : 20,
              duration: 0.5,
              ease: "power3.out",
              overwrite: "auto",
            });
          });
        },
      });

      imageRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 20 });
      });

      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="platform" ref={sectionRef} className="relative py-section">
      <Container>
        <div className="mb-16 max-w-3xl md:mb-24">
          <Eyebrow>Platform workflow</Eyebrow>
          <h2 className="mt-5 text-display-lg text-balance">
            One platform that moves from live system evidence to{" "}
            <span className="font-serif italic font-normal grad-text">audit-ready output.</span>
          </h2>
        </div>

        <div ref={stickyRef} className="hidden min-h-[78vh] grid-cols-12 items-start gap-10 pt-2 md:grid">
          <div className="relative col-span-5 pl-6 pt-4">
            <div className="absolute left-0 top-0 h-full w-px bg-white/[0.08]" />
            <span
              ref={railRef}
              className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-grad-accent"
            />
            <div className="flex min-h-[56vh] max-h-[680px] flex-col justify-between gap-5">
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  className={cn("transition-opacity duration-500", active === i ? "opacity-100" : "opacity-30")}
                >
                  <div className="mb-3 text-eyebrow uppercase text-white/40">Step {s.n}</div>
                  <h3 className="text-[clamp(1.35rem,1.7vw,2rem)] font-medium tracking-tight leading-[1.02]">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[clamp(0.85rem,0.95vw,1rem)] leading-relaxed text-white/65">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative col-span-7 flex min-h-[56vh] max-h-[680px] items-center self-center">
            <div className="relative w-full aspect-[3016/1644]">
            <div className="pointer-events-none absolute -inset-6 bg-grad-radial-accent opacity-18 blur-2xl" />
            {steps.map((s, i) => (
              <div
                key={s.n}
                ref={(el) => {
                  imageRefs.current[i] = el;
                }}
                className="absolute inset-0 overflow-hidden border border-white/10 bg-[#081019] shadow-glass"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 768px) 60vw, 100vw"
                  unoptimized
                />
              </div>
            ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12 md:hidden">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="flex flex-col gap-4"
            >
              <div className="text-eyebrow uppercase text-white/40">Step {s.n}</div>
              <h3 className="text-2xl font-medium tracking-tight">{s.title}</h3>
              <p className="leading-relaxed text-white/65">{s.body}</p>
              <div className="relative mt-2 aspect-[4/3] overflow-hidden border border-white/10 bg-[#081019]">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  sizes="100vw"
                  className="object-fill"
                  unoptimized
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
