/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFB800',
          hover: '#E5A600',
          dark: '#B38100',
        },
        secondary: {
          DEFAULT: '#1A1A1A',
          lighter: '#2A2A2A',
          dark: '#0F0F0F',
        },
        accent: {
          DEFAULT: '#FF4D00',
          hover: '#E64500',
        },
        background: '#0A0A0A',
        surface: '#121212',
        border: '#262626',
        muted: '#404040',
        text: {
          primary: '#FFFFFF',
          secondary: '#A3A3A3',
          muted: '#737373',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'premium-sm': '0 2px 8px rgba(0, 0, 0, 0.4)',
        'premium-md': '0 4px 16px rgba(0, 0, 0, 0.5)',
        'premium-lg': '0 8px 32px rgba(0, 0, 0, 0.6)',
        'orange-glow': '0 0 20px rgba(255, 184, 0, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
