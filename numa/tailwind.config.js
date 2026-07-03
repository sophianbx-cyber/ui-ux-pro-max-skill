/** Tailwind Build-Konfiguration (lokaler, self-hosted Build statt CDN). */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        cream:       '#F6F2E9',
        sand:        '#EDE6D8',
        greige:      '#DED6C6',
        taupe:       '#5F5B4E',
        espresso:    '#2C2924',
        stone:       '#5C574C',
        matcha:      '#5B6B3E',
        'matcha-dk': '#46512F',
      },
      fontFamily: {
        display: ['Jost', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        jp:      ['"Noto Serif JP"', 'serif'],
      },
    },
  },
};
