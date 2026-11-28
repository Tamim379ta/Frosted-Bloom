import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FFF7EC",
          100: "#FFFBF5",
          200: "#FBEBDD",
        },
        blush: {
          50: "#FEF3F5",
          100: "#FCE4E9",
          200: "#F8CBD5",
          300: "#F2A9BA",
        },
        rose: {
          DEFAULT: "#D9667F",
          600: "#BE4A65",
        },
        cocoa: {
          DEFAULT: "#4B2E24",
          700: "#5F3B2E",
          500: "#7A5242",
          300: "#A98778",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
