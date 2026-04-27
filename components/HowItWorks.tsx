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
import integrationImage from "@/integration.webp";
import riskImage from "@/risk.webp";
import controlImage from "@/control.webp";
import dashboardImage from "@/dashboard.webp";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    title: "Understand your company comprehensively",
    body: "Connect systems, ingest internal knowledge, and continuously build a living model of your company's people, processes, and technology.",
    img: integrationImage,
  },
  {
    n: "02",
    title: "Identify risks that matter",
    body: "Analyze how you operate, where you operate, and today's threat landscape to surface the risks most relevant to your business.",
    img: riskImage,
  },
  {
    n: "03",
    title: "Build effective controls",
    body: "Design practical, achievable controls tailored to your business so risks are properly remediated.",
    img: controlImage,
  },
  {
    n: "04",
    title: "Detect and govern drifts",
    body: "Integrate with your environment to detect drift, surface gaps, and keep controls active as systems and operations change, keeping you continuously ready for audits, customers, and regulations.",
    img: dashboardImage,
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
    <section id="platform" ref={sectionRef} className="relative pt-section pb-16">
      <Container>
        <div className="mb-4 max-w-3xl md:mb-10">
          <Eyebrow>Platform workflow</Eyebrow>
        </div>

        <div ref={stickyRef} className="hidden min-h-[88vh] grid-cols-12 items-start gap-10 md:grid">
          <div className="relative col-span-5 pl-6">
            <div className="absolute left-0 top-0 h-full w-px bg-white/[0.08]" />
            <span
              ref={railRef}
              className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-grad-accent"
            />
            <div className="flex flex-col justify-center gap-[clamp(2rem,5vh,4rem)]">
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

          <div className="relative col-span-7 flex min-h-[70vh] max-h-[780px] items-center self-center">
            <div className="relative grid w-full">
              <div className="pointer-events-none absolute -inset-6 bg-grad-radial-accent opacity-18 blur-2xl" />
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  ref={(el) => {
                    imageRefs.current[i] = el;
                  }}
                  className="relative col-start-1 row-start-1 overflow-hidden border border-white/10 bg-[#081019] shadow-glass"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <Image
                    src={s.img}
                    alt={s.title}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="h-auto w-full"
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
              <div className="mt-2 overflow-hidden border border-white/10 bg-[#081019]">
                <Image
                  src={s.img}
                  alt={s.title}
                  sizes="100vw"
                  className="h-auto w-full"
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
