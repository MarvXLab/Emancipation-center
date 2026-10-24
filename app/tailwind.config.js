/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:       '#ffffff',
        'bg-2':   '#f8f8f8',
        card:     '#ffffff',
        'card-2': '#f4f4f6',
        gold:     '#F5C842',
        'gold-dark': '#D4A017',
        border:   '#e5e7eb',
        muted:    '#6b7280',
        navy:     '#0B0C1A',
        dark:     '#0B0C1A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.5s ease forwards',
        'slide-left': 'slideLeft 0.6s ease forwards',
        'slide-right':'slideRight 0.6s ease forwards',
      },
      keyframes: {
        fadeUp:      { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:      { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideLeft:   { '0%': { opacity: '0', transform: 'translateX(40px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideRight:  { '0%': { opacity: '0', transform: 'translateX(-40px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
}
