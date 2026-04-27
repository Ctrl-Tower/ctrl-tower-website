"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";

const frameworks = [
  { id: "soc2",     name: "SOC 2",     badge: "/badge-soc2.svg" },
  { id: "iso27001", name: "ISO 27001", badge: "/badge-iso27001.svg" },
  { id: "pci",      name: "PCI DSS",   badge: "/badge-pcidss.svg" },
  { id: "gdpr",     name: "GDPR",      badge: "/badge-gdpr.svg" },
  { id: "ffiec",    name: "FFIEC",     badge: "/badge-ffiec.svg" },
  { id: "nydfs",    name: "NYDFS",     badge: "/badge-nydfs.svg" },
  { id: "ccpa",     name: "CCPA",      badge: "/badge-ccpa.svg" },
  { id: "hitrust",  name: "HITRUST",   badge: "/badge-hitrust.svg" },
  { id: "iso42001", name: "ISO 42001", badge: "/badge-iso42001.svg" },
  { id: "hipaa",    name: "HIPAA",     badge: "/badge-hipaa.svg" },
  { id: "nist",     name: "NIST",      badge: "/badge-nist.svg" },
  { id: "fedramp",  name: "FedRAMP",   badge: "/badge-fedramp.svg" },
];

export default function Frameworks() {
  return (
    <section id="frameworks" className="relative py-20 md:py-28">
      <Container>
        <h2 className="mb-4 max-w-3xl text-display-xl font-medium leading-[1.05] tracking-[-0.04em] text-white">
          When risks are managed,{" "}
          <span className="font-serif italic font-normal grad-text">compliance follows.</span>
        </h2>
        <p className="mb-14 max-w-xl text-base leading-relaxed text-white/55">
          Rooted in proven standards so compliance is built in.
        </p>

        {/* Desktop: all in one flex row */}
        <div className="hidden lg:flex items-center gap-3">
          {frameworks.map((f) => (
            <div key={f.id} className="relative aspect-square flex-1 min-w-0">
              <Image
                src={f.badge}
                alt={f.name}
                fill
                sizes="10vw"
                className="object-contain"
                unoptimized
              />
            </div>
          ))}
          <div className="flex aspect-square flex-1 min-w-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
              +more
            </span>
          </div>
        </div>

        {/* Mobile: 4-per-row grid, show first 7 + more */}
        <div className="grid grid-cols-4 gap-3 lg:hidden">
          {frameworks.slice(0, 7).map((f) => (
            <div key={f.id} className="relative aspect-square w-full">
              <Image
                src={f.badge}
                alt={f.name}
                fill
                sizes="25vw"
                className="object-contain"
                unoptimized
              />
            </div>
          ))}
          <div className="flex aspect-square w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
              +more
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
