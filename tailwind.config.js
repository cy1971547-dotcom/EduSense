/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B6CC9D',
        'primary-dark': '#A1B887',
        accent: '#A1B887',
        'bg-base': '#CED1C3',
        surface: '#191C21',
        'surface-2': '#22272E',
        'surface-3': '#2C3038',
        'text-primary': '#111827',
        'text-secondary': '#4B5563',
        'text-muted': '#6B7280',
        border: '#8C9680',
        'border-subtle': '#D1D5C8',
        // Mastery status colors
        weak: '#E07070',
        developing: '#E8A855',
        proficient: '#7EC8A4',
        mastered: '#B6CC9D',
      },
      fontFamily: {
        display: ['Gloock', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      borderRadius: {
        card: '32px',
        control: '31px',
        pill: '9999px',
        xl: '16px',
        '2xl': '24px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.18)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.28)',
        glow: '0 0 0 3px rgba(182,204,157,0.35)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in': 'slideIn 0.35s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn: { from: { opacity: '0', transform: 'translateX(-12px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
      },
    },
  },
  plugins: [],
}
