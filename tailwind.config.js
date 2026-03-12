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
        display: ['"Clash Display"', '"Space Grotesk"', 'sans-serif'],
        body: ['Inter', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        purple: {
          50: '#F3EDFF',
          100: '#E8DCFF',
          200: '#D0B8FF',
          300: '#B48EFF',
          400: '#9968F5',
          500: '#7E45F2', // Brand Primary — Fashion Violet
          600: '#6A30D8',
          700: '#5118B5',
          800: '#3A1590', // Brand Secondary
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
        accent: {
          DEFAULT: '#CBFF00',
          hover: '#D8FF33',
          active: '#B5E600',
        },
        dark: {
          bg: '#13101E',
          card: '#1E1A2E',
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
        'gradient-brand': 'linear-gradient(135deg, #7E45F2, #3A1590)',
        'gradient-accent': 'linear-gradient(135deg, #7E45F2, #CBFF00)',
        'gradient-glow': 'radial-gradient(circle, rgba(126,69,242,0.15), transparent 70%)',
      },
      boxShadow: {
        'cta': '0 4px 20px rgba(203,255,0,0.3)',
        'cta-hover': '0 6px 24px rgba(203,255,0,0.4)',
        'card': '0 2px 8px rgba(15, 11, 26, 0.04)',
        'card-hover': '0 8px 30px rgba(15, 11, 26, 0.1), 0 2px 8px rgba(15, 11, 26, 0.06)',
        'card-dark': '0 4px 20px rgba(0,0,0,0.3)',
        'card-dark-hover': '0 8px 40px rgba(0,0,0,0.4), 0 0 20px rgba(126,69,242,0.1)',
        'dropdown': '0 10px 40px rgba(15, 11, 26, 0.1), 0 2px 10px rgba(15, 11, 26, 0.05)',
        'mega': '0 20px 60px rgba(15, 11, 26, 0.12), 0 4px 20px rgba(15, 11, 26, 0.06)',
        'hero-input': '0 0 0 1px rgba(126,69,242,0.1), 0 8px 40px rgba(15,11,26,0.3), 0 0 80px rgba(126,69,242,0.08)',
        'hero-input-focus': '0 0 0 1px rgba(126,69,242,0.25), 0 8px 40px rgba(15,11,26,0.3), 0 0 80px rgba(126,69,242,0.12)',
      },
      animation: {
        'glow-breathe': 'glow-breathe 8s ease-in-out infinite',
        'glow-breathe-slow': 'glow-breathe 10s ease-in-out infinite 2s',
        'glow-breathe-accent': 'glow-breathe 12s ease-in-out infinite 4s',
        'float': 'float 2s ease-in-out infinite',
        'bounce-down': 'bounce-down 2s infinite',
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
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
        'pulse-slow': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
