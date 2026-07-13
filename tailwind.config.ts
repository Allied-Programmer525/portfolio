import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        background: "#05070D",
        surface: "#0B0F1A",
        foreground: "#E6E9F2",
        muted: "#8A93A8",
        border: "rgba(255,255,255,0.08)",
        primary: {
          DEFAULT: "#2F6FED",
          light: "#5B8DEF",
        },
        cyan: {
          DEFAULT: "#22D3EE",
        },
        violet: {
          DEFAULT: "#8B5CF6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(47,111,237,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(139,92,246,0.15), transparent 45%), radial-gradient(circle at 50% 100%, rgba(34,211,238,0.12), transparent 40%)",
        "aurora-gradient":
          "linear-gradient(120deg, #2F6FED 0%, #22D3EE 45%, #8B5CF6 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(47,111,237,0.45)",
        "glow-cyan": "0 0 40px -10px rgba(34,211,238,0.4)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "gradient-move": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "gradient-move": "gradient-move 8s ease infinite",
        blink: "blink 1s step-start infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
