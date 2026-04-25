import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05060A",
        surface: "#0B0E17",
        line: "rgba(255,255,255,0.08)",
        accent1: "#8EE3FF",
        accent2: "#4E7AFF",
        accent3: "#31D0AA",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["Avenir Next", "Aptos", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["Iowan Old Style", "Baskerville", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5.2vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.04em", fontWeight: "500" }],
        "display-lg": ["clamp(2rem, 4vw, 3.4rem)", { lineHeight: "1.06", letterSpacing: "-0.03em", fontWeight: "500" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.4rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "500" }],
        eyebrow: ["0.68rem", { lineHeight: "1", letterSpacing: "0.22em", fontWeight: "500" }],
      },
      spacing: {
        section: "clamp(6rem, 12vw, 10rem)",
      },
      backgroundImage: {
        "grad-accent": "linear-gradient(135deg, #8EE3FF 0%, #4E7AFF 100%)",
        "grad-radial-accent": "radial-gradient(ellipse at center, rgba(142,227,255,0.18), transparent 60%)",
        "noise": "url('/noise.svg')",
      },
      boxShadow: {
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 30px 80px -20px rgba(0,0,0,0.6)",
        glow: "0 0 40px -10px rgba(142,227,255,0.35)",
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        marquee: "marquee 40s linear infinite",
        pulseRing: "pulseRing 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
