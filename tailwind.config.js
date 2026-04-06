/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: {
            50: '#FAF0DB',
            100: '#F5ECD7',
            200: '#E8D5B8',
            300: '#C5A882',
            400: '#8B4513',
            500: '#5C2E1E',
            600: '#3C1810',
            700: '#2A100A',
            800: '#1A0A06',
            900: '#0D0503',
          },
          gold: {
            50: '#FFF8E7',
            100: '#F5E6BF',
            200: '#E8C875',
            300: '#D4A853',
            400: '#C5943A',
            500: '#B8862D',
            600: '#9A7025',
            700: '#7A581D',
          },
          cream: {
            50: '#FFFCF5',
            100: '#FFF8E7',
            200: '#FAF0DB',
            300: '#F5ECD7',
          },
          black: {
            DEFAULT: '#1A1A1A',
            deep: '#0D0D0D',
            light: '#2A2A2A',
          }
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 168, 83, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 168, 83, 0.6)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4A853, #E8C875, #C5943A)',
        'dark-gradient': 'linear-gradient(180deg, #0D0D0D, #1A1A1A, #2A2A2A)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(212,168,83,0.1), transparent)',
      }
    },
  },
  plugins: [],
}
