import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: '#050505',
        white: '#FFFFFF',
        red: {
          DEFAULT: '#E10600',
          dim: '#B10500'
        },
        ivory: {
          DEFAULT: '#F8F6F2',
          50: '#FCFBF9',
          100: '#F2EEE7',
          200: '#EAE4D9'
        },
        line: '#E7E2DA',
        grey: {
          50: '#FCFBF9',
          100: '#F2EEE7',
          200: '#DFDFDF',
          400: '#9B948A',
          600: '#5F5F5F',
          700: '#4A453D',
          900: '#2E2A24',
          950: '#211E1A'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif']
      },
      backgroundImage: {
        'red-glow': 'radial-gradient(circle, rgba(196,84,52,0.12) 0%, rgba(196,84,52,0.04) 45%, transparent 70%)',
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        soft: '0 12px 30px -12px rgba(33,28,22,0.12)',
        softer: '0 6px 16px -8px rgba(33,28,22,0.08)'
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(.22,.61,.36,1) infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' }
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.8' },
          '70%': { transform: 'scale(1.4)', opacity: '0' },
          '100%': { opacity: '0' }
        }
      }
    }
  },
  plugins: []
};

export default config;
