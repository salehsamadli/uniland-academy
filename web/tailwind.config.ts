import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#083335',
          50: '#f0f9f9',
          100: '#dbf0f0',
          200: '#bde2e3',
          300: '#90cecf',
          400: '#5ab1b3',
          500: '#3f9597',
          600: '#347a7d',
          700: '#2e6265',
          800: '#294f52',
          900: '#083335',
        },
        accent: {
          DEFAULT: '#2BB4A6',
          50: '#f0fdfb',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eedd8',
          400: '#2BB4A6',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;