/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        accent: {
          50: '#fdf2f8',
          100: '#fce7f3',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
        },
      },
      backgroundImage: {
        'app-gradient': 'none',
        'app-gradient-dark': 'none',
        'brand-gradient': 'none',
        'brand-gradient-soft': 'none',
      },
      backgroundColor: {
        'app-bg': '#f8fafc',
        'app-bg-dark': '#0f172a',
        'brand-main': '#0891b2',
        'brand-soft': '#f0f9ff',
      },
    },
  },
  plugins: [],
}
