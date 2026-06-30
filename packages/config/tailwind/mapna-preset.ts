import type { Config } from "tailwindcss";

const mapnaPreset = {
  theme: {
    extend: {
      colors: {
        "bg-dark": "#0A1628",
        "bg-light": "#F5F5F5",
        accent: "#C8102E",
        "accent-hover": "#A50D26",
        "text-primary": "#FFFFFF",
        "text-on-light": "#1A1A1A",
        "text-muted": "#888888",
        "nav-bg": "rgba(10, 22, 40, 0.85)",
        divider: "rgba(255,255,255,0.12)",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        fa: ["var(--font-vazirmatn)", "sans-serif"],
        "fa-display": ["var(--font-estedad)", "var(--font-vazirmatn)", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
        quote: "1100px",
      },
      spacing: {
        section: "clamp(80px, 10vw, 120px)",
        gutter: "32px",
      },
      borderRadius: {
        ui: "8px",
        card: "12px",
        pill: "9999px",
      },
      screens: {
        sm: "480px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      boxShadow: {
        sm: "0 4px 16px rgba(10, 22, 40, 0.08)",
        lg: "0 12px 40px rgba(10, 22, 40, 0.14)",
        nav: "0 2px 20px rgba(0,0,0,0.4)",
      },
      animation: {
        "bounce-chevron": "bounce-chevron 2s ease-in-out infinite",
      },
      keyframes: {
        "bounce-chevron": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Partial<Config>;

export default mapnaPreset;
