
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#080B14",
        violetGlow: "#8B5CF6",
        electricBlue: "#3B82F6",
      },
    },
  },
  plugins: [],
};
