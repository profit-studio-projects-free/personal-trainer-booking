/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#08090B',
          900: '#0C0D10',
          850: '#101115',
          800: '#16181D',
          700: '#1E2128',
          600: '#2A2D36',
          500: '#3A3E48',
        },
        bone: {
          50: '#FAFAF7',
          100: '#F4F4EE',
          200: '#E8E8DD',
          300: '#D4D4C5',
        },
        volt: {
          50: '#F4FFE0',
          100: '#E5FFB8',
          200: '#D1FF7A',
          300: '#BFFF3F',
          400: '#A8F31A',
          500: '#8DD908',
          600: '#6FAB04',
        },
        ember: {
          400: '#FF6A1A',
          500: '#F25210',
          600: '#D63F08',
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
        'radial-fade': 'radial-gradient(ellipse at top, rgba(191,255,63,0.12), transparent 60%)',
      },
      boxShadow: {
        'glow-volt': '0 0 0 1px rgba(191,255,63,0.4), 0 20px 60px -20px rgba(191,255,63,0.45)',
        'card': '0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.6)',
        'lift': '0 30px 80px -30px rgba(0,0,0,0.7)',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2.4s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'mega': '-0.06em',
      },
    },
  },
  plugins: [],
}
