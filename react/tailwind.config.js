/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono:    ['"Share Tech Mono"', 'monospace'],
        display: ['"Orbitron"', 'monospace'],
        body:    ['"Rajdhani"', 'sans-serif'],
      },
      colors: {
        neon:   '#00ff88',
        neon2:  '#7c3aed',
        neon3:  '#00d4ff',
        bg:     '#080b0f',
        bg2:    '#0d1117',
        bg3:    '#111820',
        card:   '#0f1923',
        border: '#1a2a3a',
        muted:  '#6e7d8e',
      },
      animation: {
        blink:  'blink 1s step-end infinite',
        fadeUp: 'fadeUp 0.5s ease both',
        pulse2: 'pulse2 2s ease-in-out infinite',
        glow:   'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        blink:     { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        fadeUp:    { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulse2:    { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.4' } },
        glowPulse: { '0%,100%': { boxShadow: '0 0 8px rgba(0,255,136,0.3)' }, '50%': { boxShadow: '0 0 24px rgba(0,255,136,0.6)' } },
      },
    },
  },
  plugins: [],
}
