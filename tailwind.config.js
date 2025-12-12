/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'quiz-canvas': '#eef9fb',
        'quiz-panel': '#e8f7fb',
        'quiz-title': '#1f5f6f',
        'quiz-selected': '#dff6fb',
        'quiz-highlight': '#cfeff6',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
