// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0b0b0f',
        'glass': 'rgba(255, 255, 255, 0.04)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
        'gradient-start': '#6c4cff',
        'gradient-end': '#8b5cf6',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(94.76deg, #6C4CFF 4.76%, #8B5CF6 93.67%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(11, 11, 15, 0) 0%, #0B0B0F 100%)',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['80px', '90px'],
        'section-title': ['48px', '58px'],
        'card-title': ['24px', '32px'],
      },
      backdropBlur: {
        'glass': '40px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 20px rgba(108, 76, 255, 0.5)' },
          'to': { boxShadow: '0 0 40px rgba(108, 76, 255, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}