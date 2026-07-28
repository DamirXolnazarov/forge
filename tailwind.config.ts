import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        accent: "var(--accent)",
        "accent-secondary": "var(--accent-secondary)",
        "accent-tertiary": "var(--accent-tertiary)",
        "accent-warm": "var(--accent-warm)",
        border: "var(--border)",
        destructive: "var(--destructive)",
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "sans-serif"],
        mono: ["var(--font-share-tech)", "monospace"],
        body: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "glow-accent": "0 0 24px rgba(0,255,136,0.25)",
        "glow-warm": "0 0 24px rgba(222,115,86,0.3)",
        "glow-secondary": "0 0 24px rgba(255,0,255,0.25)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
