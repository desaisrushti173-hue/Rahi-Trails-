/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-teal': '#064B50',
        'ocean-teal': '#0D8585',
        'warm-orange': '#F28C28',
        'golden-sand': '#F4C76B',
        cream: '#FFF9EF',
        'dark-text': '#183438',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translate3d(-150%, 0, 0) skewX(-20deg)' },
          '100%': { transform: 'translate3d(150%, 0, 0) skewX(-20deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 1s ease-out',
        'pulse-soft': 'pulse-soft 5s ease-in-out infinite',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(6, 75, 80, 0.08)',
        card: '0 4px 20px rgba(24, 52, 56, 0.06)',
        elevated: '0 16px 40px rgba(6, 75, 80, 0.14)',
        glow: '0 8px 24px rgba(242, 140, 40, 0.24)',
      },
    },
  },
  plugins: [],
};
