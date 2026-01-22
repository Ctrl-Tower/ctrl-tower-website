import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ctrl Tower - AI-Powered Compliance Automation",
  description: "Automate cybersecurity compliance (SOC 2, ISO 27001, HIPAA) without the cost or manpower of a full security team.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body>{children}</body>
    </html>
  );
}

