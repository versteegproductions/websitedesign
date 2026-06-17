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
        navy: {
          950: "#050814",
          900: "#0B1026",
          800: "#0D1535",
          700: "#111A45",
        },
        indigo: {
          900: "#1A1B3A",
          800: "#1E2050",
        },
        electric: {
          DEFAULT: "#3B5BFF",
          light: "#5B78FF",
          dark: "#2A45E8",
        },
        violet: {
          DEFAULT: "#7C3AED",
          light: "#A855F7",
          dark: "#6D28D9",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(59,91,255,0.35) 0%, rgba(124,58,237,0.2) 40%, transparent 70%)",
        "mesh-gradient": "radial-gradient(at 20% 30%, rgba(59,91,255,0.15) 0px, transparent 50%), radial-gradient(at 80% 70%, rgba(168,85,247,0.15) 0px, transparent 50%), radial-gradient(at 50% 50%, rgba(26,27,58,0.8) 0px, transparent 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        "glow-blue": "0 0 40px rgba(59,91,255,0.3), 0 0 80px rgba(59,91,255,0.1)",
        "glow-purple": "0 0 40px rgba(124,58,237,0.3), 0 0 80px rgba(124,58,237,0.1)",
        "glow-sm": "0 0 20px rgba(59,91,255,0.2)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
