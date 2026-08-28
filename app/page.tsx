import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Frameworks from "@/components/Frameworks";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";
import { absoluteUrl, previewImage, siteDescription, siteName, siteTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: siteTitle,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl(previewImage),
        width: 2988,
        height: 1712,
        alt: siteTitle,
      },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  alternateName: "Ctrl Tower",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/ctrl-tower-logo-without-text.webp"),
  description: siteDescription,
  email: "support@ctrltower.org",
  sameAs: [
    "https://www.linkedin.com/company/ctrl-tower",
    "https://linktr.ee/ctrltower",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: absoluteUrl("/"),
  description: siteDescription,
  publisher: {
    "@type": "Organization",
    name: siteName,
    logo: absoluteUrl("/ctrl-tower-logo-without-text.webp"),
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-ink text-white">
      {/* One tag per node: a top-level array is valid JSON-LD, but parsers that read
          `data["@context"]` off the root throw on it. Objects keep every consumer happy. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Navbar />
      <Hero />
      <HowItWorks />
      <Frameworks />
      <CTABand />
      <Footer />
    </main>
  );
}
