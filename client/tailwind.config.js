/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Make sure this line is present
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
