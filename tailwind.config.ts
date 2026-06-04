import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        canvas: {
          dark: "#070B14",
          darker: "#030508",
          light: "#F7F8FC",
          muted: "#EEF1F8",
        },
        brand: {
          indigo: "#6366F1",
          violet: "#8B5CF6",
          sky: "#38BDF8",
          teal: "#2DD4BF",
          amber: "#FBBF24",
        },
        accent: {
          cyan: "#38BDF8",
          blue: "#6366F1",
          violet: "#8B5CF6",
          pink: "#EC4899",
        },
        text: {
          primary: "#FFFFFF",
          muted: "#94A3B8",
          charcoal: "#0F172A",
          slate: "#64748B",
        },
      },
      backgroundImage: {
        "hero-dark":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.25), transparent), linear-gradient(180deg, #070B14 0%, #0F1629 50%, #030508 100%)",
        "hero-light":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.12), transparent), linear-gradient(180deg, #F7F8FC 0%, #FFFFFF 100%)",
        "accent-primary": "linear-gradient(135deg, #6366F1 0%, #38BDF8 100%)",
        "accent-secondary": "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)",
        "accent-warm": "linear-gradient(135deg, #FBBF24 0%, #F97316 100%)",
        "text-gradient": "linear-gradient(135deg, #FFFFFF 0%, #94A3B8 50%, #6366F1 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(99, 102, 241, 0.5)",
        "glow-sm": "0 0 24px -6px rgba(56, 189, 248, 0.4)",
        card: "0 4px 24px -4px rgba(0, 0, 0, 0.2)",
        "card-hover": "0 12px 40px -8px rgba(99, 102, 241, 0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.85" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionDuration: { DEFAULT: "300ms" },
      transitionTimingFunction: { DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)" },
    },
  },
  plugins: [],
};

export default config;
