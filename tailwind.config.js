/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Tailwind 3 ships opacity steps only in multiples of 5. The design system uses
      // fine-grained alpha values (e.g. border-ink/12, bg-forest/92), so fill in 0–100.
      opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, String(i / 100)])),
      colors: {
        forest: '#102A24',
        'forest-deep': '#0A1C18',
        earth: '#76543A',
        soil: '#A66A42',
        sand: '#D8C19A',
        cream: '#F4F0E7',
        'cream-dark': '#EAE4D7',
        moss: '#82966A',
        'forest-green': '#456B4D',
        ocean: '#315F79',
        sky: '#9DC7D8',
        charcoal: '#171B19',
        ink: '#1B2420',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.1rem, 8.4vw, 8.4rem)', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.6rem, 5.6vw, 5.4rem)', { lineHeight: '0.96', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2.1rem, 3.6vw, 3.6rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-sm': ['clamp(1.6rem, 2.4vw, 2.4rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        shell: '1560px',
        prose: '68ch',
      },
      spacing: {
        section: 'clamp(5rem, 11vw, 11rem)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.9)', opacity: '0' },
          '100%': { opacity: '0' },
        },
        scrollLine: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        drift: 'drift 9s ease-in-out infinite',
        pulseRing: 'pulseRing 2.6s ease-out infinite',
        scrollLine: 'scrollLine 2.6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
