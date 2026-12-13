/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep forest green accents over warm, nearly-black graphite.
        brand: {
          50: '#f4f8e9', 100: '#e6efcf', 200: '#d0e1aa', 300: '#b4cf7a',
          400: '#91b34f', 500: '#6e9138', 600: '#55752c', 700: '#405b24',
          800: '#30451d', 900: '#243517',
        },
        ink: {
          50: '#f1f2eb', 100: '#e4e6d9', 200: '#c9cdb8', 300: '#a9ae95',
          400: '#7b826c', 500: '#606652', 600: '#494f41', 700: '#34382f',
          800: '#23271f', 900: '#171b16', 950: '#0e120d',
        },
        white: '#f7f5eb',
        success: {
          500: '#548548',
        },
        danger: {
          300: '#e3a49b',
          400: '#cb776b',
          500: '#b03a2e',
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
        card: '0 1px 2px rgba(8, 15, 8, 0.16), 0 8px 24px -16px rgba(8, 15, 8, 0.4)',
        lift: '0 18px 48px -22px rgba(4, 10, 5, 0.65), 0 3px 12px -4px rgba(4, 10, 5, 0.3)',
        btn: 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 2px 6px rgba(30, 48, 18, 0.4)',
        'btn-hover': 'inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 8px 18px -8px rgba(30, 48, 18, 0.62)',
        'btn-press': 'inset 0 1px 2px rgba(24, 39, 15, 0.45)',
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
