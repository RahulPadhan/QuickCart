/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      textShadow: {             // <-- add this inside extend
        'lg': '2px 2px 8px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [
    function ({ addUtilities, theme }) {   // <-- add this plugin
      const textShadow = theme('textShadow');
      const newUtilities = Object.keys(textShadow).map(key => ({
        [`.text-shadow-${key}`]: { textShadow: textShadow[key] },
      }));
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
  ],
};
