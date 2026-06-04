/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9E9',
        ink: '#0D2D8C',
        electric: '#2D63FF',
        sun: '#FFD044'
      },
      fontFamily: {
        groovy: ['"Quadratum Unum"', '"Cooper Black"', '"Arial Rounded MT Bold"', 'cursive'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 42px rgba(13, 45, 140, 0.14)'
      }
    }
  },
  plugins: []
}
