/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-teal': '#075B53',
        'deep-teal-dark': '#054640',
        'ocean-teal': '#0B7A70',
        'warm-orange': '#E98B36',
        'warm-orange-dark': '#D27624',
        'golden-sand': '#F0C571',
        cream: '#F5EBDD',
        'cream-soft': '#FAF5EC',
        'dark-text': '#1F2933',
        'muted-text': '#52606D',
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -8px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translate3d(-150%, 0, 0) skewX(-20deg)' },
          '100%': { transform: 'translate3d(150%, 0, 0) skewX(-20deg)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 0.9s ease-out',
      },
      boxShadow: {
        soft: '0 8px 28px rgba(7, 91, 83, 0.08)',
        card: '0 2px 16px rgba(31, 41, 51, 0.05)',
        elevated: '0 16px 40px rgba(7, 91, 83, 0.12)',
        glow: '0 6px 20px rgba(233, 139, 54, 0.22)',
      },
    },
  },
  plugins: [],
};
