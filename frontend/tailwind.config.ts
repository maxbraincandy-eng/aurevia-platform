import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#141414',
          muted: '#1F1F1F',
        },
        ivory: {
          DEFAULT: '#FAF9F6',
          soft: '#F2F0EA',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#DABF8A',
          dark: '#9E7E3F',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Didot', 'Bodoni MT', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.18em',
      },
      maxWidth: {
        gallery: '90rem',
      },
    },
  },
  plugins: [],
};

export default config;
