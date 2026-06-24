/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020e24',
          900: '#041734',
          800: '#08264e',
        },
        brand: {
          400: '#28a8ff',
          500: '#0878ff',
          600: '#0563e8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(3, 22, 49, 0.09)',
        glow: '0 0 38px rgba(18, 133, 255, 0.28)',
      },
    },
  },
  plugins: [],
}
