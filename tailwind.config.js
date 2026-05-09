/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        forest: '#0f3d2e',
        moss: '#6d8a5f',
        leaf: '#9fca7d',
        cream: '#fff9ed',
        soil: '#6c4f37',
        clay: '#c7aa82'
      },
      boxShadow: {
        botanical: '0 24px 70px rgba(17, 67, 49, 0.16)',
        bevel: 'inset 0 1px 0 rgba(255,255,255,0.74), 0 18px 50px rgba(45, 63, 42, 0.14)'
      }
    }
  },
  plugins: []
};
