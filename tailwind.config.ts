import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF7F1",
          50: "#FDFBF7",
          100: "#FAF7F1",
          200: "#F2ECDF",
          300: "#E7DEC9",
        },
        charcoal: {
          DEFAULT: "#1F1B16",
          50: "#F4F2EE",
          100: "#E5E0D7",
          200: "#A39A8B",
          300: "#5C5447",
          400: "#332E26",
          500: "#1F1B16",
          600: "#15120E",
        },
        gold: {
          DEFAULT: "#A67B2A",
          50: "#F6EFDD",
          100: "#E9D6A4",
          200: "#D4B36A",
          300: "#BC9341",
          400: "#A67B2A",
          500: "#8B6420",
          600: "#6E4F18",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      maxWidth: {
        prose: "62ch",
        site: "1280px",
      },
      boxShadow: {
        edge: "0 1px 0 0 rgba(31, 27, 22, 0.08)",
        soft: "0 8px 24px -8px rgba(31, 27, 22, 0.18)",
        "soft-lg": "0 12px 32px -10px rgba(31, 27, 22, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
