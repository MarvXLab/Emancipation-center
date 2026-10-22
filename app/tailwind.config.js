/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:       '#0B0C1A',
        'bg-2':   '#0F1020',
        card:     '#13142A',
        'card-2': '#1A1B35',
        gold:     '#F5C842',
        'gold-dark': '#D4A017',
        border:   '#1E2040',
        muted:    '#8B8FA8',
        navy:     '#0B0C1A',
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
