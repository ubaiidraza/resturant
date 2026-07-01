/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf8ee',
          100: '#f9eccb',
          200: '#f3d893',
          300: '#edc05b',
          400: '#e7ab36',
          500: '#d4992c', // primary gold
          600: '#b87c22',
          700: '#945e1f',
          800: '#794c20',
          900: '#65401f',
        },
        charcoal: {
          50: '#f4f4f5',
          100: '#e5e5e7',
          200: '#cacace',
          300: '#a3a3aa',
          400: '#74747e',
          500: '#5a5a64',
          600: '#46464f',
          700: '#34343c',
          800: '#1f1f25',
          900: '#121216',
          950: '#0a0a0c',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f3d893 0%, #d4992c 50%, #945e1f 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out forwards',
        'spin-slow': 'spin 12s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
      },
    },
  },
  plugins: [],
}
