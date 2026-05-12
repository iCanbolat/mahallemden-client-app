const designTokens = require('./design/tokens/mahallemden.tokens.json');

const { colors, radius, spacing, typography } = designTokens;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './constants/**/*.{js,jsx,ts,tsx}',
    './design/**/*.{js,jsx,ts,tsx}',
    './features/**/*.{js,jsx,ts,tsx}',
    './hooks/**/*.{js,jsx,ts,tsx}',
    './navigation/**/*.{js,jsx,ts,tsx}',
    './providers/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: [typography.fontFamily.body],
        display: [typography.fontFamily.headline],
        label: [typography.fontFamily.label],
        mono: [typography.fontFamily.mono],
      },
      spacing,
      borderRadius: radius,
    },
  },
  plugins: [],
};
