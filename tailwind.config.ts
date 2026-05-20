import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#121211",
        paper: "#f6f3ee",
        bone: "#e8e0d5",
        graphite: "#2f302e",
        brass: "#b99362",
        moss: "#4e5b4a",
        clay: "#9b6757",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(18, 18, 17, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
