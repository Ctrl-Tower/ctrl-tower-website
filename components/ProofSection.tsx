"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const proofCards = [
  {
    title: "Live control mapping",
    body: "Map one control implementation across multiple frameworks and keep evidence lineage attached to every mapped requirement.",
    image: "/control-mapping.webp",
    alt: "Control mapping interface",
  },
  {
    title: "Structured questionnaire workflows",
    body: "Collect responses, review completeness, and keep answers linked to the supporting evidence instead of buried in email threads.",
    image: "/questionnaire-complete.webp",
    alt: "Questionnaire workflow",
  },
  {
    title: "Evidence flows with context",
    body: "Show how controls, systems, and evidence artifacts connect so operators and auditors are looking at the same source chain.",
    image: "/compliance-flow-uploaded-no-arrows-left20.webp",
    alt: "Evidence flow diagram",
  },
];

export default function ProofSection() {
  return (
    <section id="resources" className="relative py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Eyebrow>Platform proof</Eyebrow>
            <h2 className="mt-5 text-display-lg text-balance">
              Product proof that shows how the system works, not just how the homepage{" "}
              <span className="font-serif italic font-normal grad-text">sounds.</span>
            </h2>
          </div>
          <div className="text-white/64 lg:col-span-7">
            <p className="max-w-2xl leading-relaxed">
              Ctrl Tower should earn trust the same way the product does: by making data
              lineage, workflow boundaries, and operator decisions legible. These views are
              here to explain the platform mechanics, not to decorate the page.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5">
          {proofCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 rounded-[32px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] p-4 md:grid-cols-[1.2fr_0.8fr] md:p-5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#09111b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 62vw, 100vw"
                  className="object-cover object-top"
                  unoptimized
                />
              </div>

              <div className="flex flex-col justify-center p-3 md:p-6">
                <p className="text-sm uppercase tracking-[0.18em] text-white/40">
                  Proof {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-white/66">{card.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
