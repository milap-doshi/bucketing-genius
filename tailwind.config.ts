/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#ec4899",
      },
      backdropBlur: {
        glass: "10px",
      },
      backgroundColor: {
        glass: "rgba(255, 255, 255, 0.03)",
      },
      borderColor: {
        glass: "rgba(255, 255, 255, 0.1)",
      },
    },
  },
  plugins: [],
  darkMode: "class",
}
