import type { Config } from 'tailwindcss';

// Colors and fonts come from the theme tokens in src/app/globals.css (:root).
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        ruby: token('ruby'),
        paper: token('paper'),
        ink: token('ink'),
        line: token('line'),
        muted: token('muted'),
        subtle: token('subtle')
      },
      fontFamily: {
        display: ['var(--font-headline)'],
        serif: ['var(--font-statement)'],
        sans: ['var(--font-text)']
      },
      boxShadow: {
        soft: '0 18px 40px -18px rgba(37,37,37,0.22)',
        card: '0 2px 6px rgba(37,37,37,0.06), 0 18px 40px -12px rgba(37,37,37,0.28)',
        'card-hover': '0 4px 10px rgba(37,37,37,0.08), 0 28px 56px -14px rgba(37,37,37,0.36)',
        softer: '0 6px 16px -8px rgba(37,37,37,0.1)'
      },
      animation: {
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(.22,.61,.36,1) infinite'
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.8' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { opacity: '0' }
        }
      }
    }
  },
  plugins: []
};

export default config;
