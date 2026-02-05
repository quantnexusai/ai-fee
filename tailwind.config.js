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
        paper: {
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f5f0eb',
          300: '#ede5db',
          400: '#e8dfd5',
          500: '#d5cabb',
          600: '#b8a890',
          700: '#9a8a72',
          800: '#7d6f5c',
          900: '#645a4a',
        },
        terracotta: {
          50: '#fdf3ee',
          100: '#fae4d9',
          200: '#f4c5ad',
          300: '#eda07d',
          400: '#d68660',
          500: '#c4704b',
          600: '#a85a3a',
          700: '#8c4930',
          800: '#733d2b',
          900: '#5f3427',
        },
        sage: {
          50: '#f1f5f1',
          100: '#dde7de',
          200: '#bdd0bf',
          300: '#95b398',
          400: '#6f9672',
          500: '#5b7a5e',
          600: '#4a6b4d',
          700: '#3b5640',
          800: '#314535',
          900: '#29392d',
        },
        ink: {
          50: '#f7f7f6',
          100: '#e5e4e2',
          200: '#cac8c4',
          300: '#aaa7a1',
          400: '#8a867f',
          500: '#6f6b65',
          600: '#59564f',
          700: '#494641',
          800: '#3d3b37',
          900: '#2e2c29',
          950: '#1a1917',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['5rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-sm': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      animation: {
        'fade-rise': 'fadeRise 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'breathe': 'breathe 6s ease-in-out infinite',
      },
      keyframes: {
        fadeRise: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
      },
      transitionTimingFunction: {
        'fee': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
