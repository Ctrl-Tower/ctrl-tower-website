"use client";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const isTouch = typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;
    if (reduced || isTouch) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Expose for ScrollTrigger proxy
    (window as any).__lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, [reduced]);

  return <>{children}</>;
}
