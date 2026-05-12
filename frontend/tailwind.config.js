/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0B0E14', // Main background
          800: '#121620', // Card background
          700: '#1A1F2E', // Lighter card/input
          600: '#232A3D', // Hover states
        },
        cyan: {
          400: '#33EFFF',
          500: '#00E5FF', // Main buttons
          600: '#00C2D9',
        },
        lime: {
          400: '#D9FF33',
          500: '#CCFF00', // Prices, highlights
          600: '#AADD00',
        },
        slate: {
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-cyan': 'linear-gradient(135deg, #00E5FF 0%, #0088FF 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0B0E14 0%, #121620 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
