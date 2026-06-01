/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#080b18',
          900: '#11162a',
          800: '#18213c',
        },
        lavender: {
          300: '#c7b8ff',
          400: '#a99af7',
        },
        cream: '#f8f4ea',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
