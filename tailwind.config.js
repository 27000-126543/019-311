/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        navy: {
          900: "#0A1628",
          800: "#0F1E33",
          700: "#162440",
          600: "#1A2B45",
          500: "#2A3B55",
        },
        amber: {
          primary: "#E8A838",
        },
        coral: {
          primary: "#E85D4A",
        },
      },
    },
  },
  plugins: [],
};
