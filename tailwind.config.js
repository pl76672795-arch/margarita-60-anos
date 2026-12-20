/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0F0C08',
        'obsidian-soft': '#1A140D',
        champagne: '#FAF4E8',
        ivory: '#FFFDF8',
        gold: '#D4AF37',
        'gold-light': '#F4DC96',
        'gold-dark': '#9E7722',
        bronze: '#5A4318',
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
