/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        main: '#09090b',
        muted: '#71717a',
        subtle: '#a1a1aa',
        bg: '#ffffff',
        surface: '#f4f4f5',
        border: '#e4e4e7',
        brand: '#e11d48',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Roboto Mono', 'SF Mono', 'monospace'],
      },
      boxShadow: {
        'pop': '0 20px 40px -10px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}

