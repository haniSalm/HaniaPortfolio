/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        seashell: {
          50: '#FFF5F5',
          100: '#FFE8E8',
          200: '#FFD6D9',
          300: '#FFB8BE',
          400: '#FF8E99',
          500: '#FF6B7A',
          600: '#E84C5C',
          700: '#C83A48',
          800: '#A83240',
          900: '#8A2F3A',
        },
        sage: {
          50: '#F1F8F4',
          100: '#E1F0E8',
          200: '#C6DDD2',
          300: '#A3C3AF',
          400: '#7CA589',
          500: '#5C8A6A',
          600: '#477054',
          700: '#3A5B44',
          800: '#324C3A',
          900: '#2A4032',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
