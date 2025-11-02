/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        srm: {
          DEFAULT: '#0B5CFF',
          50: '#E6F0FF',
          100: '#CCE0FF',
          500: '#0B5CFF',
          600: '#0847CC',
          700: '#063399'
        },
        free: {
          DEFAULT: '#16A34A',
          50: '#DCFCE7',
          500: '#16A34A',
          600: '#15803D'
        },
        occupied: {
          DEFAULT: '#EF4444',
          50: '#FEE2E2',
          500: '#EF4444',
          600: '#DC2626'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-success': 'linear-gradient(135deg, #16A34A 0%, #059669 100%)',
        'gradient-danger': 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(240,90%,70%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,90%,60%,0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(340,90%,60%,0.3) 0px, transparent 50%)'
      },
      boxShadow: {
        'card': '0 6px 18px rgba(2,6,23,0.12)',
        'card-hover': '0 12px 32px rgba(2,6,23,0.18)',
        'glow-sm': '0 0 15px rgba(11,92,255,0.5)',
        'glow-green': '0 0 20px rgba(22,163,74,0.6)',
        'glow-red': '0 0 20px rgba(239,68,68,0.6)',
        '3d': '0 20px 50px rgba(0,0,0,0.2), 0 10px 20px rgba(0,0,0,0.15)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem'
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'scale-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        'rotate-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        }
      },
      animation: {
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
        'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.4s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'rotate-slow': 'rotate-slow 20s linear infinite'
      },
      transitionDuration: {
        '400': '400ms'
      }
    }
  },
  plugins: []
};

