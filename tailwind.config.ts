import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        'great-vibes': ['Great Vibes', 'cursive'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        sinhala: ['Noto Sans Sinhala', 'sans-serif'],
      },
      colors: {
        ivory: '#fdf8f0',
        cream: '#f5ead8',
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e8c96a',
          dark: '#a07830',
        },
        maroon: {
          DEFAULT: '#8b1a1a',
          dark: '#5c0f0f',
          light: '#b52020',
        },
        brown: {
          DEFAULT: '#6b5a3e',
          dark: '#2c1810',
          light: '#9b8060',
        },
      },
    },
  },
  plugins: [],
}

export default config
