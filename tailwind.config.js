/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05070a',
        surface: '#090c11',
        surface2: '#0e131a',
        green: '#4ade80',
        cyan: '#22d3ee',
        amber: '#fbbf24',
        magenta: '#f472b6',
        line: 'rgba(74,222,128,0.16)',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
