import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "Ctrl Tower — Certified in weeks. Compliant every day after.",
  description:
    "One platform for SOC 2, ISO 27001, GDPR, HIPAA, NIST, PCI DSS — evidence, controls, and continuous monitoring.",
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
