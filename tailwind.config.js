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
          brown: '#3B2115',
          chocolate: '#28150D',
          gold: '#C89A3C',
          champagne: '#D9B66D',
          cream: '#FFF8EF',
          ivory: '#FFFCF7',
          beige: '#E9DCCB',
          taupe: '#B8A58F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200,154,60,0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(200,154,60,0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C89A3C 0%, #D9B66D 50%, #C89A3C 100%)',
        'brown-gradient': 'linear-gradient(135deg, #3B2115 0%, #28150D 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FFF8EF 0%, #FFFCF7 100%)',
      },
    },
  },
  plugins: [],
}
