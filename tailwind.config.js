/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'tablet-sm': '1024px',
        'tablet-wide': '1366px',
      },
    },
  },
  plugins: [],
}