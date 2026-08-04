import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0D7A6E',
          secondary: '#16A34A',
          accent: '#6EE7B7',
          supporting: '#A7F3D0',
        },
        ink: '#0F1720',
        surface: { paper: '#F7F7F2', soft: '#F3FAF7', muted: '#E8F4F0' },
        border: '#D5E5E0',
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 32, 0.08)',
        focus: '0 0 0 3px rgba(110, 231, 183, 0.55)',
      },
      maxWidth: { content: '1120px', wide: '1280px', reading: '720px' },
    },
  },
  plugins: [forms],
} satisfies Config;
