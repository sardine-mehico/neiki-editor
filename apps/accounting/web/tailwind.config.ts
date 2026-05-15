// @design-ref DesignSystem.md — colors, radii, spacing all derive from the system.
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        // Surfaces
        page: "#F8FAFC",
        card: "#FFFFFF",
        // Borders explicitly named for grep-ability
        hairline: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Maps to DesignSystem.md §3
        display: ["28px", { lineHeight: "34px", letterSpacing: "-0.02em", fontWeight: "600" }],
        h1: ["22px", { lineHeight: "28px", letterSpacing: "-0.015em", fontWeight: "600" }],
        h2: ["16px", { lineHeight: "22px", letterSpacing: "-0.01em", fontWeight: "600" }],
        body: ["14px", { lineHeight: "20px" }],
        data: ["13px", { lineHeight: "18px", fontWeight: "500" }],
        caption: ["12px", { lineHeight: "16px", letterSpacing: "0.01em", fontWeight: "500" }],
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      spacing: {
        // 4px grid is the Tailwind default; named tokens are aliases for clarity.
        "page-gutter": "24px",
        "section-gap": "32px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 220ms cubic-bezier(0.22,0.61,0.36,1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
