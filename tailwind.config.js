/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wise: {
          blue:   '#1a3a5c',
          gold:   '#f5a623',
          green:  '#27ae60',
          red:    '#e74c3c',
          gray:   '#f4f6f8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
