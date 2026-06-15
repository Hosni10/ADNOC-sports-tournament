/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4A574',
          light: '#E8C9A0',
          dark: '#B8863A',
          bright: '#F5C842',
        },
        navy: {
          DEFAULT: '#0F172A',
          light: '#1E293B',
          mid: '#334155',
        },
        teal: {
          brand: '#0891B2',
          light: '#22D3EE',
        },
        orange: {
          brand: '#EA580C',
        },
        slate: {
          brand: '#64748B',
        },
        groups: {
          g1: '#A78BFA',
          g2: '#EF4444',
          g3: '#10B981',
          g4: '#3B82F6',
          girls1: '#F472B6',
          girls2: '#FB923C',
          women: '#FBBF24',
        }
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0F172A 0%, #0F172A 50%, #1E293B 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4A574, #F5C842)',
        'teal-gradient': 'linear-gradient(135deg, #0891B2, #22D3EE)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 165, 116, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(212, 165, 116, 0.7)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
