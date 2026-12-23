import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0a1330',
        deep: '#0b1a40',
        navy: '#13286b',
        royal: '#1e4bd2',
        glow: '#3d6dff',
        ice: '#9eeaff',
        pale: '#cfe0ff',
      },
      fontFamily: {
        display: ['"Josefin Sans"', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        arcade: ['"Press Start 2P"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(61, 109, 255, 0.45)',
        bar: '0 0 10px #ffffff, 0 0 28px #3d6dff, 0 0 70px #1e4bd2',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        bob: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(7px)' } },
        ping2: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '80%, 100%': { transform: 'scale(3)', opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 240ms linear infinite',
        bob: 'bob 1.6s ease-in-out infinite',
        ping2: 'ping2 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
