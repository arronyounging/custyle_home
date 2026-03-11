/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        purple: {
          50: '#F5F0FF',
          100: '#EBE0FF',
          200: '#D4BDFF',
          300: '#B794FF',
          400: '#9B6BFF',
          500: '#7B3CFD', // Brand Primary
          600: '#6425E0',
          700: '#4F17B8',
          800: '#3C1590', // Brand Secondary
          900: '#280E61',
        },
        neutral: {
          50: '#F8F7FB',  // Page BG
          100: '#EFEDF4',
          200: '#D8D4E2',
          300: '#B8B3C4',
          400: '#9E99AE',
          500: '#7A7489',
          600: '#625B73',
          700: '#4A4358', // Body text
          800: '#2D2640',
          900: '#1C1529',
          950: '#0F0B1A',
        },
        cta: {
          start: '#FF6B2C',
          end: '#FF2D78',
          'hover-start': '#FF8150',
          'hover-end': '#FF4D8E',
          'active-start': '#E55D22',
          'active-end': '#E5246A',
        },
        success: {
          50: '#ECFDF5',
          500: '#10B981',
          700: '#047857',
        },
        warning: {
          50: '#FFFBEB',
          500: '#F59E0B',
          700: '#B45309',
        },
        error: {
          50: '#FEF2F2',
          500: '#EF4444',
          700: '#B91C1C',
        },
        info: {
          50: '#EFF6FF',
          500: '#3B82F6',
          700: '#1D4ED8',
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0F0B1A 0%, #1A0E3A 50%, #2D1260 100%)',
        'gradient-brand': 'linear-gradient(135deg, #7B3CFD 0%, #3C1590 100%)',
        'gradient-accent': 'linear-gradient(135deg, #7B3CFD 0%, #FF2D78 100%)',
        'gradient-cta': 'linear-gradient(135deg, #FF6B2C 0%, #FF2D78 100%)',
      },
      boxShadow: {
        'cta': '0 4px 16px rgba(255, 45, 120, 0.3)',
        'cta-hover': '0 6px 20px rgba(255, 45, 120, 0.4)',
        'card': '0 2px 8px rgba(15, 11, 26, 0.04)',
        'card-hover': '0 8px 30px rgba(15, 11, 26, 0.1), 0 2px 8px rgba(15, 11, 26, 0.06)',
        'dropdown': '0 10px 40px rgba(15, 11, 26, 0.1), 0 2px 10px rgba(15, 11, 26, 0.05)',
        'mega': '0 20px 60px rgba(15, 11, 26, 0.12), 0 4px 20px rgba(15, 11, 26, 0.06)',
        'hero-input': '0 0 0 1px rgba(123, 60, 253, 0.1), 0 8px 40px rgba(15, 11, 26, 0.3), 0 0 80px rgba(123, 60, 253, 0.08)',
        'hero-input-focus': '0 0 0 1px rgba(123, 60, 253, 0.25), 0 8px 40px rgba(15, 11, 26, 0.3), 0 0 80px rgba(123, 60, 253, 0.12)',
      },
      animation: {
        'glow-breathe': 'glow-breathe 6s ease-in-out infinite',
        'glow-breathe-slow': 'glow-breathe 8s ease-in-out infinite 2s',
        'float': 'float 2s ease-in-out infinite',
        'bounce-down': 'bounce-down 2s infinite',
      },
      keyframes: {
        'glow-breathe': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'bounce-down': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
    },
  },
  plugins: [],
}
