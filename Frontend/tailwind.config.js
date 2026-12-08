import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const softShadow = '0 2px 8px -4px rgb(27 24 42 / .12), 0 1px 2px rgb(27 24 42 / .04)';

export default {
  content: [
    path.join(__dirname, './index.html'),
    path.join(__dirname, './src/**/*.{js,ts,jsx,tsx}').replace(/\\/g, '/'),
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff', 100: '#ece8ff', 200: '#dbd3ff', 300: '#c3b6ff',
          400: '#b3a0ff', 500: '#8065d9', 600: '#6549b9', 700: '#543a9f',
          800: '#44317f', 900: '#372960', 950: '#241d3f',
        },
        slate: {
          50: '#f7f7f9', 100: '#efeff3', 200: '#dedee6', 300: '#c8c7d2',
          400: '#a6a5b5', 500: '#6b6a79', 600: '#54545f', 700: '#42414d',
          800: '#303039', 900: '#222229', 950: '#18181e',
        },
        cyanBrand: { 50: '#ecfdfb', 100: '#ccf2ed', 500: '#368e87', 600: '#27776f', 700: '#20645e' },
        darkBg: '#18181e', darkCard: '#222229', darkCardHover: '#303039', darkBorder: '#393941',
      },
      fontFamily: { sans: ['"Segoe UI Variable Text"', '"Segoe UI"', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        sm: softShadow, md: softShadow, lg: softShadow, xl: softShadow,
        '2xl': '0 10px 32px -14px rgb(20 18 33 / .25)',
        'glow-indigo': softShadow, 'glow-emerald': softShadow, 'glow-cyan': softShadow,
      },
      transitionDuration: { DEFAULT: '200ms', 300: '200ms', 500: '200ms', 700: '200ms' },
    },
  },
  plugins: [],
};
