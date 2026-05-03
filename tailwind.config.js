/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'charcoal': '#1a1a1a',
        'dark-bg': '#0f0f0f',
        'gold': '#d4af37',
        'gold-light': '#e5c158',
        'text-light': '#f5f5f5',
        'text-muted': '#b0b0b0',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        bounce: 'bounce 1s infinite',
      },
    },
  },
  plugins: [],
}
