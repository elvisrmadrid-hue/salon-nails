import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Paleta Mually Nails: durazno, crema y vino (tomada del logo y de la calculadora de referencia).
        cream: "#fffaf6",
        // "blush" = vino. 700 es el color principal de la marca.
        blush: {
          50: "#fbf2f1",
          100: "#f5e1df",
          200: "#e9c3c0",
          300: "#d79a98",
          400: "#b9676c",
          500: "#9a3f49",
          600: "#832c37",
          700: "#72202d",
          800: "#5c1823",
          900: "#43111a",
        },
        // "nude" = durazno. 200 es el fondo de la página.
        nude: {
          50: "#fbf4ef",
          100: "#f8ebe2",
          200: "#f3e0d4",
          300: "#e6c9b8",
          400: "#d2a994",
        },
        gold: {
          300: "#e8d3b0",
          400: "#d2b183",
          500: "#b8925e",
          700: "#8a6a3d",
        },
        ink: {
          DEFAULT: "#3a2a2a",
          soft: "#6f5b57",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(114, 32, 45, 0.22)",
        card: "0 4px 24px -10px rgba(58, 42, 42, 0.14)",
      },
      borderRadius: {
        arch: "999px 999px 1.5rem 1.5rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
