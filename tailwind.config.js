/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: "#051a14",
          900: "#07261d",
          800: "#0b382b",
          DEFAULT: "#0b382b",
          700: "#114d3c",
          600: "#17634d",
          500: "#1f7a60",
        },
        sage: {
          50: "#f2f8f5",
          100: "#e2f0e9",
          200: "#c4e0d3",
          300: "#9bc7b4",
          400: "#6ea890",
          DEFAULT: "#5a947c",
        },
        gold: {
          light: "#f3d88e",
          DEFAULT: "#C9A34A",
          dark: "#9a7624",
        },
        cream: {
          DEFAULT: "#F7F1E5",
          light: "#FFFDF7",
        }
      },
      fontFamily: {
        moul: ["Moul", "serif"],
        moulpali: ["Moulpali", "serif"],
        dangrek: ["Dangrek", "sans-serif"],
        dancing: ["Dancing Script", "cursive"],
        preahvihear: ["Preahvihear", "serif"],
      }
    },
  },
  plugins: [],
};
