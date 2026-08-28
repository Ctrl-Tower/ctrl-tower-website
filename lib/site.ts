export const siteUrl = "https://app.ctrltower.org";

export const siteName = "Ctrl Tower";

export const siteTitle = "Ctrl Tower | The operating system for AI-era risk management";

export const siteDescription =
  "Ctrl Tower helps security and GRC teams manage AI-era risk with continuous evidence, control mapping, compliance workflows, and audit-ready monitoring.";

export const previewImage = "/preview.webp";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
