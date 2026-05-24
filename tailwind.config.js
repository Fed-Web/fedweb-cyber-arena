/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#05060a',
          900: '#0a0c14',
          800: '#0f1220',
          700: '#161a2c',
          600: '#1f2438',
        },
        neon: {
          cyan: '#22d3ee',
          blue: '#3b82f6',
          violet: '#a855f7',
          green: '#22ff88',
          pink: '#ff3df0',
        },
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(60% 50% at 50% 0%, rgba(34,211,238,0.18) 0%, rgba(168,85,247,0.10) 35%, transparent 70%)',
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(34,211,238,0.35), 0 0 24px rgba(34,211,238,0.25)',
        'neon-violet': '0 0 0 1px rgba(168,85,247,0.4), 0 0 28px rgba(168,85,247,0.3)',
        'neon-green': '0 0 0 1px rgba(34,255,136,0.4), 0 0 28px rgba(34,255,136,0.3)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '1' },
          '50%': { opacity: '0.4' },
          '55%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        flicker: 'flicker 4s linear infinite',
        marquee: 'marquee 30s linear infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
