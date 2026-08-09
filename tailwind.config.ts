import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#080b10",
          900: "#0d1117",
          800: "#131a24",
          700: "#1b2430",
          600: "#28323f",
          500: "#3a4552",
        },
        blueprint: {
          200: "#bfe0ff",
          300: "#8fc7ff",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
        },
        brass: {
          300: "#e3b688",
          400: "#c08552",
          500: "#a86c3d",
        },
        ink: {
          100: "#e6edf3",
          300: "#c3ccd6",
          500: "#8b949e",
          700: "#5b6470",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "blueprint-grid":
          "linear-gradient(rgba(96,165,250,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.06) 1px, transparent 1px)",
        "blueprint-grid-major":
          "linear-gradient(rgba(96,165,250,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.1) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "24px 24px",
        "grid-major": "120px 120px",
      },
      keyframes: {
        "gear-spin": {
          to: { transform: "rotate(90deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "gear-spin": "gear-spin 0.6s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
