import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm cream/beige palette
        cream: {
          50: '#FFFDFB',
          100: '#FFF9F3',
          200: '#FFF5EB',
          300: '#FFEEDD',
          400: '#FFE4CC',
          500: '#FFD9B8',
        },
        // Primary blue color (matching logo)
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        // Accent coral/salmon - warm complement to blue
        coral: {
          50: '#FFF5F3',
          100: '#FFE8E3',
          200: '#FFD5CC',
          300: '#FFB5A3',
          400: '#FF8C6B',
          500: '#FF6B47',
          600: '#E84E2A',
          700: '#C93D1D',
          800: '#A63219',
          900: '#8A2C18',
        },
        // Accent teal - analogous to blue
        teal: {
          50: '#F0FDFC',
          100: '#CCFBF7',
          200: '#99F6EE',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        // Dark canvas colors
        dark: {
          50: '#F7F7F8',
          100: '#ECECF0',
          200: '#D5D5DC',
          300: '#B0B0BD',
          400: '#85859A',
          500: '#66667F',
          600: '#515168',
          700: '#434355',
          800: '#3A3A48',
          900: '#18181B',
          950: '#0A0A0C',
        },
        // Brown/warm neutrals
        brown: {
          50: '#FAF5F0',
          100: '#F0E6D9',
          200: '#E0CDB3',
          300: '#C9A97C',
          400: '#B38B4D',
          500: '#8B6914',
          600: '#5C4813',
          700: '#3D2E0A',
          800: '#2D2006',
          900: '#1A1204',
        },
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'var(--font-heebo)', 'Montserrat', 'Heebo', 'system-ui', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        heebo: ['var(--font-heebo)', 'Heebo', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'marquee-left': 'marquee-left 30s linear infinite',
        'marquee-left-slow': 'marquee-left 40s linear infinite',
        'marquee-right': 'marquee-right 35s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'marquee-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      }
    },
  },
  plugins: [],
};

export default config;
