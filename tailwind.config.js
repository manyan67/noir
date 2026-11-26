/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          primary: '#090A0C',
          secondary: '#191C20',
          tertiary: '#25282D',
          cool: '#85898E',
          light: '#E8E8E5',
          muted: '#A1A4A8',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      spacing: {
        'section': '80px',
      },
      transitionProperty: {
        transform: 'transform',
      },
    },
  },
  plugins: [],
}
