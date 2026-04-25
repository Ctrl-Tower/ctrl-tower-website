"use client";

// import dynamic from "next/dynamic";
// import { createElement } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
// import Script from "next/script";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import Container from "@/components/ui/Container";
// import { usePrefersReducedMotion, isLowPowerDevice } from "@/lib/useReducedMotion";

// const MonolithScene = dynamic(() => import("@/components/three/MonolithScene"), {
//   ssr: false,
//   loading: () => null,
// });

const trust = [
  { src: "/soc2-logo-clean.png", alt: "SOC 2" },
  { src: "/iso27001-logo.png", alt: "ISO 27001" },
  { src: "/gdpr-logo.png", alt: "GDPR" },
  { src: "/hipaa-logo.png", alt: "HIPAA" },
  { src: "/nist-logo.png", alt: "NIST" },
  { src: "/pci-dss-logo.png", alt: "PCI DSS" },
];

export default function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  // const reduced = usePrefersReducedMotion();
  // const [allowScene, setAllowScene] = useState(false);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLFormElement | null>(null);

  // useEffect(() => {
  //   const allow = !isLowPowerDevice();
  //   if (!allow) return;
  //   const t = setTimeout(() => setAllowScene(true), 80);
  //   return () => clearTimeout(t);
  // }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [subRef.current, ctaRef.current],
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.25 }
      );
      if (sceneRef.current) {
        gsap.fromTo(
          sceneRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.6, ease: "power2.out", delay: 0.2 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  function handleLeadCapture(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      router.push("/contact");
      return;
    }
    router.push(`/contact?email=${encodeURIComponent(value)}`);
  }

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      {/* <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
        strategy="afterInteractive"
      /> */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(142,227,255,0.05),transparent_24%),radial-gradient(circle_at_76%_18%,rgba(78,122,255,0.05),transparent_20%),linear-gradient(180deg,#061019_0%,#05060A_55%,#05060A_100%)]" />
        {/* <div
          ref={sceneRef}
          className="absolute left-1/2 top-[15%] h-[56vh] w-[18vw] min-w-[150px] max-w-[230px] -translate-x-1/2 opacity-16 md:h-[72vh] md:opacity-24"
          aria-hidden
        >
          {createElement("model-viewer", {
            src: "/meshy/ctrl-tower-textured.glb",
            alt: "Ctrl Tower 3D model",
            ar: false,
            autoplay: true,
            "camera-controls": false,
            "auto-rotate": true,
            "rotation-per-second": "12deg",
            "interaction-prompt": "none",
            "shadow-intensity": "0",
            "exposure": "0.82",
            "disable-zoom": true,
            style: {
              width: "100%",
              height: "100%",
              background: "transparent",
              "--poster-color": "transparent",
            },
          } as any)}
        </div> */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,6,10,0.32)_0%,rgba(5,6,10,0.14)_22%,rgba(5,6,10,0.1)_50%,rgba(5,6,10,0.24)_78%,rgba(5,6,10,0.38)_100%)]" />
        <div className="noise-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <Container className="relative flex min-h-[100svh] flex-col justify-center pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1.08fr)]">
          <div className="relative z-10">
            <h1 className="max-w-[18ch] text-balance text-[clamp(2.2rem,4.1vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
              Operate trust continuously.
              <br />
              <span className="font-serif italic font-normal grad-text">Not</span> just at audit time.
            </h1>

            <p
              ref={subRef}
              className="mt-5 max-w-[56rem] text-[14px] leading-relaxed text-white/68 text-pretty md:text-[16px]"
            >
              Ctrl Tower gives security and GRC operators one control plane for evidence
              collection, framework mapping, drift detection, approval-bound remediation,
              and auditor-ready exports.
            </p>

            <form
              ref={ctaRef}
              onSubmit={handleLeadCapture}
              className="mt-7 flex w-full max-w-[38rem] flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Work email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12 flex-1 border border-white/10 bg-white/[0.02] px-4 text-[14px] text-white outline-none transition-colors placeholder:text-white/34 focus:border-white/25"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center border border-white bg-white px-5 text-[14px] font-medium text-ink transition-all hover:border-accent1 hover:bg-accent1"
              >
                Get started
              </button>
            </form>
            <p className="mt-6 max-w-[48rem] text-[10px] uppercase tracking-[0.2em] text-white/40">
              Enter your work email to continue and share more about your company.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative pt-12 lg:pt-0 lg:-mr-[18vw] xl:-mr-[26vw]"
          >
            <div className="pointer-events-none absolute -inset-16 bg-[radial-gradient(ellipse_at_50%_40%,rgba(142,227,255,0.12),rgba(78,122,255,0.06)_38%,transparent_70%)] blur-3xl" />
            <div className="pointer-events-none absolute -inset-px rounded-[2px] bg-[linear-gradient(135deg,rgba(142,227,255,0.25),transparent_35%,transparent_65%,rgba(78,122,255,0.18))] opacity-60" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[55%] z-10 bg-[linear-gradient(to_right,transparent,#05060A_75%)]" />
            <div className="relative overflow-hidden border border-r-0 border-white/[0.08] bg-[#071018] shadow-[0_40px_120px_-20px_rgba(8,18,32,0.85),0_0_0_1px_rgba(255,255,255,0.04)_inset]">
              <div className="relative w-full">
                <Image
                  src="/dashboard.png"
                  alt="Ctrl Tower platform view"
                  width={0}
                  height={0}
                  sizes="(min-width: 1280px) 75vw, (min-width: 1024px) 65vw, 100vw"
                  className="h-auto w-full"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 md:mt-20">
          <p className="mb-5 text-eyebrow uppercase text-white/40">Supports core frameworks</p>
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-8 gap-y-5 md:gap-x-12"
          >
            {trust.map((t) => (
              <li key={t.alt} className="relative h-7 w-20 md:h-8 md:w-24">
                <Image src={t.src} alt={t.alt} fill sizes="96px" className="object-contain object-left invert opacity-55 transition-opacity hover:opacity-90" unoptimized />
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-eyebrow uppercase text-white/35">
        Scroll
      </div>
    </section>
  );
}
