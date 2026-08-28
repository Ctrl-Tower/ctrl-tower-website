import type { Metadata } from "next";
import { absoluteUrl, previewImage, siteDescription, siteName } from "@/lib/site";

const title = "Request a demo";
const description =
  "Request a Ctrl Tower demo for AI-era risk management, continuous compliance, control monitoring, and audit-ready GRC workflows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: absoluteUrl("/contact"),
    images: [
      {
        url: absoluteUrl(previewImage),
        width: 2988,
        height: 1712,
        alt: siteDescription,
      },
    ],
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
