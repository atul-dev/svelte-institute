/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Calm palette: ink text, indigo primary, amber accent (logo recoloured to match)
        ink: { DEFAULT: '#0E1530', soft: '#3B4256', muted: '#5F6478' },
        brand: {
          50: '#EEF2FF', 100: '#E0E7FF', 200: '#C7D2FE', 300: '#A5B4FC', 400: '#818CF8',
          500: '#6366F1', 600: '#4F46E5', 700: '#4338CA', 800: '#3730A3', 900: '#312E81', 950: '#1E1B4B',
        },
        accent: {
          50: '#FFFBEB', 100: '#FEF3C7', 200: '#FDE68A', 300: '#FCD34D', 400: '#FBBF24',
          500: '#F59E0B', 600: '#D97706', 700: '#B45309', 800: '#92400E', 900: '#78350F',
        },
        paper: '#FAF7F2',
        line: '#E9E3D8',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'sans-serif'],
      },
      fontSize: {
        'fluid-xs': ['clamp(0.75rem, 0.69rem + 0.28vw, 0.875rem)', { lineHeight: '1.5' }],
        'fluid-sm': ['clamp(0.875rem, 0.8rem + 0.33vw, 1rem)', { lineHeight: '1.6' }],
        'fluid-base': ['clamp(1rem, 0.92rem + 0.4vw, 1.18rem)', { lineHeight: '1.65' }],
        'fluid-lg': ['clamp(1.15rem, 1.02rem + 0.6vw, 1.45rem)', { lineHeight: '1.3' }],
        'fluid-xl': ['clamp(1.5rem, 1.25rem + 1.25vw, 2.2rem)', { lineHeight: '1.15' }],
        'fluid-2xl': ['clamp(1.9rem, 1.5rem + 2vw, 3rem)', { lineHeight: '1.08' }],
        'fluid-4xl': ['clamp(2.5rem, 1.75rem + 3.6vw, 4.6rem)', { lineHeight: '1' }],
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      animation: {
        shimmer: 'shimmer 1.4s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
