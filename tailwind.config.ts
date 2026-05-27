import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0B0D",
        deep: "#111318",
        surface: "#181C24",
        raised: "#1E2433",
        "steel-blue": "#1E90FF",
        "steel-light": "#4FAEFF",
        "steel-dim": "#1A6FCC",
        "orange-molten": "#FF6B1A",
        "orange-glow": "#FF8C42",
        "orange-ember": "#CC4F0A",
        blueprint: "#1A3A6B",
        "blueprint-line": "#2A5298",
        "blueprint-bright": "#4A8FE7",
        "text-primary": "#F0F4FF",
        "text-secondary": "#8A9AB5",
        "text-muted": "#4A5568",
        "border-dim": "#1A2035",
        "border-mid": "#2A3550",
        "border-bright": "#3A5070",
        spark: "#FFAA00",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3.5rem, 8vw, 7.5rem)", { lineHeight: "0.9", letterSpacing: "-0.04em" }],
        display: ["clamp(2.5rem, 5vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "h1-fluid": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "h2-fluid": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.15" }],
      },
      letterSpacing: {
        display: "-0.04em",
        tight: "-0.02em",
        label: "0.15em",
        wide: "0.1em",
      },
      zIndex: {
        nav: "100",
        cursor: "9999",
        modal: "200",
        toast: "300",
        overlay: "150",
      },
      animation: {
        "pulse-ring": "pulseRing 2s ease-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "ticker": "ticker 30s linear infinite",
        "gradient-x": "gradientX 4s ease infinite",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "blueprint-grid":
          "linear-gradient(rgba(42, 82, 152, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(42, 82, 152, 0.08) 1px, transparent 1px)",
        "blueprint-grid-bright":
          "linear-gradient(rgba(42, 82, 152, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(42, 82, 152, 0.15) 1px, transparent 1px)",
        "steel-gradient":
          "linear-gradient(135deg, #1E90FF 0%, #0A0B0D 50%, #FF6B1A 100%)",
        "card-gradient":
          "linear-gradient(180deg, transparent 0%, rgba(10, 11, 13, 0.95) 100%)",
        "hero-radial":
          "radial-gradient(ellipse 80% 80% at 50% -20%, rgba(30, 144, 255, 0.15) 0%, transparent 60%)",
        "orange-glow":
          "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255, 107, 26, 0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-40": "40px 40px",
        "grid-60": "60px 60px",
        "200%": "200% 200%",
      },
      boxShadow: {
        "steel-glow": "0 0 20px rgba(30, 144, 255, 0.3), 0 0 60px rgba(30, 144, 255, 0.1)",
        "orange-glow": "0 0 20px rgba(255, 107, 26, 0.4), 0 0 60px rgba(255, 107, 26, 0.15)",
        "card-hover": "0 20px 60px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(30, 144, 255, 0.2)",
        "inner-glow": "inset 0 0 30px rgba(30, 144, 255, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
