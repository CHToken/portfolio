/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#0c0c0c',
          50: '#1a1a18',
          100: '#161614',
          200: '#121210',
          300: '#0e0e0d',
          400: '#0c0c0c',
          500: '#0a0a09',
          600: '#080807',
          700: '#060605',
          800: '#040403',
          900: '#020201',
        },
        ink: {
          DEFAULT: '#e6e4e1',
          100: '#f5f4f2',
          200: '#ebe9e7',
          300: '#e0ddd9',
          400: '#d5d1cc',
          500: '#b8b3ab',
          600: '#9c9690',
          700: '#78726c',
          800: '#57524d',
          900: '#3a3632',
        },
        brass: {
          50: '#fdfaf5',
          100: '#faf3e6',
          200: '#f5e6cc',
          300: '#ebd19f',
          400: '#e0bc71',
          500: '#d4a853',
          600: '#c4912e',
          700: '#9e7323',
          800: '#7e5b1c',
          900: '#5e4415',
          950: '#3a280b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Instrument Serif', 'Georgia', 'serif'],
      },
      fontSize: {
        '3xs': ['0.625rem', { lineHeight: '0.875rem' }],
        '2xs': ['0.6875rem', { lineHeight: '1.125rem' }],
      },
      transitionDuration: {
        fast: '150ms',
        base: '240ms',
        slow: '500ms',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
