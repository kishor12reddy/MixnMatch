import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F0EDE4",
        cream2: "#E8E4D8",
        ink: "#0E0E0E",
        electric: "#4A5CF7",
        electric2: "#6674FA",
        matcha: "#2AB87A",
        citrus: "#F26336",
        grape: "#9B5DE5",
        pop: "#F72585",
        sun: "#FFE14D",
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1440px",
      },
      spacing: {
        section: "clamp(2.5rem, 5vw, 5rem)",
      },
      boxShadow: {
        sketch: "5px 5px 0 #0E0E0E",
        "sketch-soft": "0 22px 70px rgba(14,14,14,.18)",
        glow: "0 0 90px rgba(74,92,247,.42)",
      },
      borderRadius: {
        organic: "38% 62% 59% 41% / 44% 42% 58% 56%",
      },
    },
  },
  plugins: [],
};

export default config;
