import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import { absoluteUrl, previewImage, siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "AI risk management",
    "GRC automation",
    "SOC 2 compliance",
    "ISO 27001 compliance",
    "continuous compliance",
    "control monitoring",
    "audit readiness",
    "risk management platform",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "Governance, risk, and compliance software",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/ctrl-tower-logo-without-text.webp",
    shortcut: "/ctrl-tower-logo-without-text.webp",
    apple: "/ctrl-tower-logo-without-text.webp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: absoluteUrl("/"),
    siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: absoluteUrl(previewImage),
        width: 2988,
        height: 1712,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [absoluteUrl(previewImage)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-ink text-white antialiased font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
