/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
      colors: {
        ink: '#1a1a2e',
        paper: '#f5f0e8',
        accent: '#c84b31',
        muted: '#6b7280',
      }
    },
  },
  plugins: [],
}