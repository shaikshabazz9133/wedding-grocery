import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Wedding-inspired palette (maroon + gold + rose)
        maroon: {
          50: "#fdf2f4",
          100: "#fbe3e8",
          200: "#f7c9d3",
          300: "#efa0b3",
          400: "#e56d8b",
          500: "#d64468",
          600: "#c02a53",
          700: "#9f1e44",
          800: "#7c2d3a",
          900: "#5f1f2c",
          950: "#3a0f18",
        },
        gold: {
          50: "#fdf9ed",
          100: "#faf0cf",
          200: "#f4df9c",
          300: "#edc862",
          400: "#e6b23a",
          500: "#c99a3f",
          600: "#b07e28",
          700: "#925f22",
          800: "#794c22",
          900: "#673f21",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        telugu: ["var(--font-telugu)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(124, 45, 58, 0.18)",
        glow: "0 0 0 1px rgba(201, 154, 63, 0.15), 0 20px 50px -20px rgba(124, 45, 58, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out",
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
