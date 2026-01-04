/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        primary: '#1c4e4f', // Emerald Dark Green (Alam & Mewah)
        secondary: '#d4a373', // Gold/Sand (Elegan)
        surface: '#f3f4f6', // Light Gray
      }
    },
  },
  plugins: [],
}