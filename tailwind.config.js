/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          bg: '#FAF8F5',
          card: '#FFFFFF',
          border: '#ECECEC',
          dark: '#141414',
        },
        gold: {
          light: '#EAD7AA',
          DEFAULT: '#C8A96A',
          dark: '#A68545',
          glow: 'rgba(200, 169, 106, 0.25)',
        },
        rose: {
          light: '#F4E3E3',
          DEFAULT: '#D9A5A5',
          dark: '#B87B7B',
        },
        charcoal: {
          light: '#2C2C2C',
          DEFAULT: '#1B1B1B',
          dark: '#111111',
        },
        muted: {
          DEFAULT: '#666666',
          light: '#888888',
          border: '#E2E2E2',
        }
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(27, 27, 27, 0.05), 0 0 15px 0 rgba(200, 169, 106, 0.08)',
        'luxury-hover': '0 30px 60px -12px rgba(27, 27, 27, 0.12), 0 0 25px 0 rgba(200, 169, 106, 0.2)',
        'gold-glow': '0 0 30px rgba(200, 169, 106, 0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
