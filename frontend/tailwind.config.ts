import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "arc-bg": "#060C1A",
        "arc-surface": "#0D1828",
        "arc-surface-2": "#132236",
        "arc-border": "#1A2D48",
        "arc-cyan": "#00CFFF",
        "arc-purple": "#6B5EF8",
        "arc-muted": "#6B8BAF",
        "arc-success": "#00E5A0",
        "arc-warning": "#FFB800",
        "arc-danger": "#FF4D6D",
      },
      backgroundImage: {
        "arc-gradient": "linear-gradient(135deg, #00CFFF 0%, #6B5EF8 100%)",
        "arc-glow": "radial-gradient(ellipse at 50% 0%, rgba(0,207,255,0.15) 0%, transparent 60%)",
      },
      animation: {
        "pulse-dot": "pulseDot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.4s ease",
        "slide-up": "slideUp 0.4s ease",
        "count": "countUp 0.2s ease",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        countUp: {
          from: { opacity: "0.6" },
          to: { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
