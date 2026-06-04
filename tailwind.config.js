/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdfbf7',
          100: '#f5efe6',
          200: '#e8ded1',
          300: '#d5c4b1',
          400: '#c5a850', // soft gold
          500: '#bca374', // golden sand
          605: '#a78b54',
          700: '#8d7b68', // warm brown accent
          800: '#5c4e3f',
          900: '#3e2723', // deep warm brown
        },
        luxury: {
          cream: '#fdfbf7', // lookbook canvas
          beige: '#f5efe6', // layout secondary
          sand: '#e8ded1', // lines & card base
          brown: '#3e2723', // deep serif titles
          gold: '#c5a850', // luxury gold borders & accents
          ivory: '#fffff0', // bright ivory accents
          dark: '#1a1a1a', // body text
          muted: '#8d7b68', // secondary texts
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
