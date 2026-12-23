/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FDF4F5',
          warm: '#F8E6E9',
          blush: '#F4DCE1',
          aged: '#EDD0D6',
          dark: '#2B171E',
        },
        ink: {
          DEFAULT: '#3D1F28',
          soft: '#6E4652',
          muted: '#9A727E',
        },
        accent: {
          maroon: '#9E4459',
          rose: '#C47687',
          terracotta: '#B55D71',
          gold: '#CFA1A6',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        paper: '0 10px 28px -6px rgba(61, 31, 40, 0.14), 0 2px 8px -1px rgba(61, 31, 40, 0.08)',
        polaroid: '0 14px 32px -6px rgba(61, 31, 40, 0.2), 0 4px 12px -2px rgba(61, 31, 40, 0.1)',
        book: '0 24px 64px rgba(24, 9, 14, 0.72)',
      },
    },
  },
  plugins: [],
};
