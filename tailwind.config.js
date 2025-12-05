module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'tinko-pink': '#ff00b7',
        'tinko-blue': '#00d1ff'
      },
      backgroundImage: {
        'tinko-gradient': 'linear-gradient(135deg,#00d1ff 0%,#ff00b7 100%)'
      }
    }
  },
  plugins: []
}