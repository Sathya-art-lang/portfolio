/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: "#030303",
        bgDarkCard: "rgba(255, 255, 255, 0.03)",
        accentCyan: "#00f2fe",
        accentBlue: "#4facfe",
        accentPurple: "#7f00ff",
        accentNeonCyan: "#06b6d4",
        accentNeonPurple: "#a855f7",
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      boxShadow: {
        glowCyan: "0 0 20px rgba(6, 182, 212, 0.2)",
        glowPurple: "0 0 20px rgba(168, 85, 247, 0.2)",
      },
    },
  },
  plugins: [],
}

