/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Brand: navy #012360 and orange #F77601 (from the Digitrum logo)
        ink: { DEFAULT: '#012360', soft: '#344260', muted: '#5A6479' },
        brand: {
          50: '#EEF3FC', 100: '#DCE6F8', 200: '#B8CCF0', 300: '#89A8E2', 400: '#5680CF',
          500: '#2C5DB8', 600: '#17469B', 700: '#0F377D', 800: '#0A2B63', 900: '#012360', 950: '#011838',
        },
        accent: {
          50: '#FFF5EB', 100: '#FFE7CF', 200: '#FFCB9A', 300: '#FFAA5E', 400: '#FC8A26',
          500: '#F77601', 600: '#D66400', 700: '#AE4F00', 800: '#8A3F04', 900: '#713408',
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
