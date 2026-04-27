import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const siteTitle = "Ctrl Tower | The operating system for AI-era risk management";
const siteDescription =
  "One platform for SOC 2, ISO 27001, GDPR, HIPAA, NIST, PCI DSS — evidence, controls, and continuous monitoring.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ctrltower.org"),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: "/ctrl-tower-logo-without-text.webp",
    shortcut: "/ctrl-tower-logo-without-text.webp",
    apple: "/ctrl-tower-logo-without-text.webp",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/preview.webp",
        width: 2010,
        height: 1632,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/preview.webp"],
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
