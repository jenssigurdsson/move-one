/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Vesturgátt brand
        navy: '#1F3A73',
        cream: '#FAF7F0',
        'cream-dark': '#F0EAD8',
        // Q-tip colors
        'qtip-stick': '#E8D5B7',
        'qtip-stick-dark': '#D4C4A0',
        'qtip-cotton': '#FFFDF7',
        // Accents
        saffron: '#F4A261',
        sage: '#7FB069',
        terracotta: '#E76F51',
        // Neutrals
        sand: '#9A8B73',
        'sand-light': '#C9BCA0',
        border: '#E8E4DC',
      },
      fontFamily: {
        sans: ['Jost', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        'display': ['clamp(2.5rem, 10vw, 4.5rem)', { lineHeight: '1', letterSpacing: '0.08em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-soft': 'pulseSoft 1.8s ease-in-out infinite',
        'hint-ring': 'hintRing 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        hintRing: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
