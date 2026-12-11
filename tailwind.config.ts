import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0A2472", 900: "#071A55", 800: "#0B2A7A", 700: "#123A9C" },
        brand: { DEFAULT: "#1E56D8", light: "#EAF1FF" },
        sun: { DEFAULT: "#FFC20E", dark: "#E6A800" },
        ink: "#0F1B3D",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        card: "0 8px 24px rgba(10,36,114,.12)",
      },
    },
  },
  plugins: [],
};
export default config;
