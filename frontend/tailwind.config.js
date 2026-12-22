/** @type {import('tailwindcss').Config} */
//
// ZYNOVATE brand palette (light theme) — sampled from the approved homepage design.
// Use ONLY these colours so the whole site stays consistent:
//
//   Text      ink (headings)  ·  body (paragraphs)  ·  muted (captions)
//   Blue      blue (links, primary buttons)  ·  deep (dark blue)  ·  sky (icon accent)
//   Green     green (text/fills, AA-safe)  ·  leaf (bright, decoration only)  ·  teal (gradient end)
//   Surfaces  white  ·  mist (alt. sections)  ·  cloud (light blue tint)  ·  mint (light green tint)
//   Borders   line
//
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zyn: {
          ink: '#06193F',
          body: '#3A4468',
          muted: '#5B6584',

          blue: '#0A5DB5',
          deep: '#0B4C8C',
          sky: '#0888D8',

          green: '#17800F',
          leaf: '#34B404',
          teal: '#0A6B52',

          mist: '#F4FAFE',
          cloud: '#EAF4FE',
          mint: '#EAFCE5',
          line: '#DCE6F2',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(6, 25, 63, 0.04), 0 8px 24px -12px rgba(6, 25, 63, 0.14)',
        soft: '0 10px 28px -10px rgba(10, 93, 181, 0.35)',
        lift: '0 18px 40px -14px rgba(10, 93, 181, 0.32)',
      },
    },
  },
  plugins: [],
};
