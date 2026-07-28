/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1020",
        surface: "#131A2B",
        surface2: "#1B2438",
        paper: "#F8FAFC",
        muted: "#94A3B8",
        signal: "#6366F1",
        live: "#22C55E",
      },

      fontFamily: {
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },

      boxShadow: {
        soft: "0 20px 60px -30px rgba(15,23,42,.35)",
      },
    },
  },
  plugins: [],
};