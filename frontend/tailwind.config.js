/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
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
