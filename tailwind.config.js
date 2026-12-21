/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#2B2116',
        'obsidian-soft': '#3E3021',
        champagne: '#F6EDE0',
        ivory: '#FDFBF7',
        cream: '#FBF6EC',
        gold: '#C89E3C',
        'gold-light': '#E9CF89',
        'gold-dark': '#9A7420',
        bronze: '#5C4422',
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
