const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette Adori Events: blu notte + oro caldo + crema
        ink: { DEFAULT: '#0B1020', soft: '#141B33', line: '#232C4D' },
        gold: { DEFAULT: '#E3B04B', light: '#F3DDA6', deep: '#8A6416' },
        cream: '#FBF7EF',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...defaultTheme.fontFamily.sans],
        display: ['var(--font-display)', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
