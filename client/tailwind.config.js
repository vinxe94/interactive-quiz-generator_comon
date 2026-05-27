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
        'app-gradient': 'linear-gradient(135deg, #ecfeff 0%, #eef2ff 42%, #fff1f2 100%)',
        'app-gradient-dark': 'linear-gradient(135deg, #04111d 0%, #111827 45%, #2e1065 100%)',
        'brand-gradient': 'linear-gradient(135deg, #06b6d4 0%, #2563eb 46%, #ec4899 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(6, 182, 212, 0.16) 0%, rgba(37, 99, 235, 0.14) 48%, rgba(236, 72, 153, 0.14) 100%)',
      },
    },
  },
  plugins: [],
}
