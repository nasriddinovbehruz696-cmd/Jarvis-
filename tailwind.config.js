/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        hull: "#0B1220",      // deep instrument-panel navy (background)
        panel: "#121B2E",     // raised panel surface
        line: "#22314C",      // hairline dividers/borders
        signal: "#3ED6C4",    // cyan-teal "active" accent
        alert: "#F2A649",     // amber accent for warnings/highlights
        mist: "#8DA0C4",      // muted secondary text
        chalk: "#EAF0FB",     // primary text
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(62,214,196,0.25), 0 0 24px rgba(62,214,196,0.12)",
      },
    },
  },
  plugins: [],
};
