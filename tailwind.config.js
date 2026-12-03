/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c1628",
        navy: "#132038",
        steel: "#4a5d73",
        mist: "#f2f4f7",
        paper: "#fafbfc",
        line: "#e2e7ee",
        accent: {
          DEFAULT: "#b8860b",
          bright: "#d4a017",
        },
        primary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        "brand-yellow": "#d4a017",
        "brand-blue": "#132038",
        "brand-orange": "#c2410c",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-instrument)", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        soft: "0 12px 40px -16px rgba(12, 22, 40, 0.18)",
        lift: "0 20px 50px -24px rgba(12, 22, 40, 0.28)",
      },
    },
  },
  plugins: [],
};
