"use client";

import { createElement, useEffect, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import Container from "@/components/ui/Container";

export default function CTABand() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [webglReady, setWebglReady] = useState(false);

  // model-viewer builds a shared THREE.WebGLRenderer the moment it upgrades. With no GL
  // context that renderer is undefined and its ARRenderer throws on `.xr`, which surfaces
  // as an unhandled runtime error rather than a missing model. Only mount it if GL works.
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setWebglReady(Boolean(gl));
      // Chrome caps live contexts per page; hand this probe's back rather than waiting on GC.
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setWebglReady(false);
    }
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
    <section className="relative overflow-hidden py-section">
      {webglReady && (
        <Script
          type="module"
          src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
          strategy="afterInteractive"
        />
      )}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(142,227,255,0.22),transparent_55%),radial-gradient(ellipse_at_30%_-10%,rgba(78,122,255,0.16),transparent_55%)]" />
        <div className="noise-overlay" />
      </div>

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(260px,0.7fr)] lg:gap-16">
          <div className="max-w-[42rem]">
            <h2 className="max-w-[16ch] text-display-xl text-balance">
              Run your next trust program from a{" "}
              <span className="font-serif italic font-normal grad-text">live control plane.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-white/65">
              Book a walkthrough focused on your actual risks — how to identify them, govern them, and stay ahead of them. Leave with a clearer operating model, not another checklist.
            </p>
            <form
              onSubmit={handleLeadCapture}
              className="mt-10 flex w-full max-w-[38rem] flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Work email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-14 min-h-[56px] flex-1 appearance-none border border-white/10 bg-white/[0.02] px-4 text-[14px] text-white outline-none transition-colors placeholder:text-white/34 focus:border-white/25"
              />
              <button
                type="submit"
                className="inline-flex h-14 items-center justify-center border border-white bg-white px-5 text-[14px] font-medium text-ink transition-all hover:border-accent1 hover:bg-accent1"
              >
                Get started
              </button>
            </form>
          </div>

          <div className="relative mx-auto h-[320px] w-full max-w-[300px] lg:h-[420px] lg:max-w-[360px]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(142,227,255,0.12),transparent_60%)] blur-3xl" />
            <div className="absolute inset-0 opacity-70" aria-hidden>
              {webglReady && createElement("model-viewer", {
                src: "/meshy/ctrl-tower-textured.glb",
                alt: "Ctrl Tower 3D model",
                ar: false,
                autoplay: true,
                "camera-controls": false,
                "auto-rotate": true,
                "rotation-per-second": "8deg",
                "interaction-prompt": "none",
                "shadow-intensity": "0",
                exposure: "0.82",
                "disable-zoom": true,
                style: {
                  width: "100%",
                  height: "100%",
                  background: "transparent",
                  "--poster-color": "transparent",
                  filter: "brightness(0.8) saturate(0.9)",
                },
              } as any)}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
