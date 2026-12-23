import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: '#1d4ed8',
        blueDeep: '#12309a',
        navy: '#0a1f66',
        ink: '#071645',
        text: '#0a1a4f',
        muted: '#3c4c80',
        sky: '#7db0fc',
        powder: '#bcd6ff',
        mist: '#e4eefe',
        yellow: '#ffd23f',
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', 'sans-serif'],
        accent: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      borderRadius: { header: '48px', panel: '36px', card: '20px', btn: '12px' },
      maxWidth: { content: '1168px' },
      boxShadow: { soft: '0 12px 32px rgba(7, 22, 69, 0.28)' },
    },
  },
  plugins: [],
} satisfies Config
