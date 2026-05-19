import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep "Ubuntu / VS Code dark" base palette
        base: "#0a0e14",
        panel: "#0d1117",
        elevated: "#11161d",
        line: "#1f2630",
        muted: "#8b97a7",
        soft: "#c9d1d9",
        // Signature terminal accent
        accent: "#64ffda",
        "accent-dim": "#1c3d36",
        // Syntax-style prompt colors
        "term-user": "#7ee787",
        "term-path": "#79c0ff",
        "term-sym": "#8b97a7",
        "term-flag": "#d2a8ff",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
