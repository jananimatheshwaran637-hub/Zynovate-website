/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zyn: {
          navy: '#020B2D',
          deep: '#051442',
          card: '#091C57',
          royal: '#0052D4',
          blue: '#007BFF',
          cyan: '#00D4FF',
          green: '#22E55B',
          lime: '#4ADE80',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(0, 212, 255, 0.25)',
        'glow-green': '0 0 28px rgba(34, 229, 91, 0.28)',
      },
    },
  },
  plugins: [],
};
