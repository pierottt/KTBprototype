import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./context/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
        },
        cream: {
          50: "#fdf7ec",
          100: "#f8efd4",
          200: "#f1e4bb",
        },
        soft: {
          sky: "#dff4ff",
          mint: "#dffcf1",
          cream: "#fff8e7",
        },
      },
      borderRadius: {
        "4xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 25px 70px rgba(148, 163, 184, 0.25)",
      },
      fontSize: {
        "2xl": ["1.5rem", { lineHeight: "2.1rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.2rem" }],
      },
    },
  },
  plugins: [],
};

export default config;
