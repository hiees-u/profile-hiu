import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./components/**/*.{vue,js,ts}', './layouts/**/*.vue', './pages/**/*.vue', './app.vue'],
  theme: {
    screens: {
      mobile: '480px',
      tablet: '768px',
      desktop: '1024px',
    },
    extend: {
      colors: {
        paper: '#F4F3EE',
        ink: '#171817',
        muted: '#777971',
        line: '#D8D8CF',
        lime: '#C8F169',
        surface: '#FBFAF6',
        night: { paper: '#171817', ink: '#F4F3EE', muted: '#AAA99F', line: '#393A35' },
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      spacing: {
        'step-1': '8px',
        'step-2': '16px',
        'step-3': '24px',
        'step-4': '32px',
        'step-6': '48px',
        'step-8': '64px',
        'step-12': '96px',
        'step-16': '128px',
      },
      fontSize: {
        display: ['clamp(4rem, 10.5vw, 9.5rem)', { lineHeight: '0.86', letterSpacing: '-0.09em' }],
        section: ['clamp(2.6rem, 6vw, 5rem)', { lineHeight: '0.96', letterSpacing: '-0.07em' }],
        metadata: ['0.65rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
      },
    },
  },
  plugins: [],
} satisfies Config
