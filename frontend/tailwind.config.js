/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        surface: {
          DEFAULT: '#F8FAFC',
          card: '#FFFFFF',
          elevated: '#FFFFFF',
        },
        content: {
          primary: '#1E293B',
          secondary: '#64748B',
        },
        border: {
          DEFAULT: '#E2E8F0',
        },
        status: {
          open: '#EF4444',
          progress: '#F59E0B',
          closed: '#22C55E',
        },
        dark: {
          bg: '#0B0F1A',
          card: '#111827',
          elevated: '#1E293B',
          border: '#334155',
          text: '#F1F5F9',
          muted: '#94A3B8',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 10px 40px -10px rgb(79 70 229 / 0.15), 0 4px 12px -2px rgb(0 0 0 / 0.06)',
        glow: '0 0 0 1px rgb(79 70 229 / 0.08), 0 8px 24px -4px rgb(79 70 229 / 0.2)',
        'glow-lg': '0 0 60px -12px rgb(79 70 229 / 0.45)',
        'dark-card': '0 4px 24px -4px rgb(0 0 0 / 0.5), 0 0 0 1px rgb(255 255 255 / 0.05)',
        'dark-glow': '0 0 40px -8px rgb(99 102 241 / 0.4), 0 0 0 1px rgb(99 102 241 / 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        shimmer: 'shimmer 1.5s infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-x': 'gradientX 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
        'grid-pattern-dark':
          'linear-gradient(to right, rgb(51 65 85 / 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgb(51 65 85 / 0.4) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(ellipse at top, rgb(79 70 229 / 0.15), transparent 55%)',
        'gradient-radial-dark': 'radial-gradient(ellipse at top, rgb(99 102 241 / 0.2), transparent 50%)',
        'mesh-light':
          'radial-gradient(at 40% 20%, rgb(99 102 241 / 0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(139 92 246 / 0.08) 0px, transparent 50%), radial-gradient(at 0% 50%, rgb(59 130 246 / 0.08) 0px, transparent 50%)',
        'mesh-dark':
          'radial-gradient(at 40% 20%, rgb(99 102 241 / 0.25) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(139 92 246 / 0.15) 0px, transparent 50%), radial-gradient(at 0% 80%, rgb(59 130 246 / 0.12) 0px, transparent 50%)',
      },
      backgroundSize: {
        grid: '32px 32px',
      },
    },
  },
  plugins: [],
};
