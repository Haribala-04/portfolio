/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#05060a', 900: '#0a0c14', 800: '#10131f', 700: '#181c2c' },
        neon: { blue: '#4d7cff', purple: '#9b5cff', cyan: '#22d3ee' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(77,124,255,0.45)',
      },
    },
  },
  plugins: [],
}
