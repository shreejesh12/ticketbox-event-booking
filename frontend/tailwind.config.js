/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
<<<<<<< HEAD
  safelist: ['tint-blue', 'tint-gold', 'tint-amber', 'tint-peach', 'tint-pink', 'tint-cream', 'tint-violet'],
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
<<<<<<< HEAD
          50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74',
          400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c',
          800: '#9a3412', 900: '#7c2d12',
        },
        ink: {
          50: '#ffffff', 100: '#f4f4f4', 200: '#e5e5e5', 300: '#c9c9c9',
          400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040',
          800: '#171717', 900: '#0a0a0a', 950: '#000000',
        },
        white: '#ffffff',
        success: {
          500: '#4b4b4b',
        },
        danger: {
          300: '#b8b8b8',
          400: '#858585',
          500: '#555555',
=======
          50: '#f1f5f7', 100: '#e2eaed', 200: '#c8d6db', 300: '#a4bac2',
          400: '#6d8b98', 500: '#2F4858', 600: '#263f4e', 700: '#203542',
          800: '#192b35', 900: '#13232b',
        },
        ink: {
          50: '#faf8f3', 100: '#f2efe8', 200: '#e1e4e3', 300: '#c2cbcc',
          400: '#9aa8aa', 500: '#748387', 600: '#58686d', 700: '#3f5055',
          800: '#2b3b40', 900: '#1d2b30', 950: '#121c20',
        },
        white: '#fffdf8',
        success: {
          500: '#28745f',
        },
        danger: {
          300: '#e3a49b',
          400: '#cb776b',
          500: '#b03a2e',
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: ['Iowan Old Style', 'Palatino Linotype', 'Palatino', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      borderRadius: {
        xl: '0.85rem',
        '2xl': '1.15rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(5, 12, 7, 0.18), 0 8px 24px -16px rgba(5, 12, 7, 0.48)',
        lift: '0 20px 52px -24px rgba(2, 8, 4, 0.72), 0 4px 14px -5px rgba(2, 8, 4, 0.38)',
        btn: 'inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 3px 8px rgba(5, 12, 7, 0.25)',
        'btn-hover': 'inset 0 1px 0 rgba(255, 255, 255, 0.34), 0 9px 22px -8px rgba(5, 12, 7, 0.38)',
        'btn-press': 'inset 0 1px 2px rgba(5, 12, 7, 0.32)',
      },
      keyframes: {
        'rise-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.32s cubic-bezier(0.22, 0.61, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
