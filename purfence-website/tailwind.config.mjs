/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0F4C81',
          'blue-dark': '#0A3359',
          'blue-light': '#E8F4FC',
        },
        success: {
          DEFAULT: '#00C853',
          dark: '#009624',
          light: '#E8F5E9',
        },
        gold: {
          DEFAULT: '#FFB300',
        },
        warning: {
          DEFAULT: '#FF9800',
          light: '#FFF3E0',
        },
        error: {
          DEFAULT: '#D32F2F',
          dark: '#B71C1C',
          light: '#FFEBEE',
        },
        info: {
          DEFAULT: '#1976D2',
          light: '#E3F2FD',
        },
        gray: {
          900: '#111827',
          700: '#374151',
          500: '#6B7280',
          300: '#D1D5DB',
          200: '#E5E7EB',
          100: '#F3F4F6',
          50: '#F9FAFB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SF Mono', 'Consolas', 'Monaco', 'monospace'],
      },
      fontSize: {
        display: ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'hero-heading': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        h1: ['36px', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '700' }],
        h2: ['30px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        h3: ['24px', { lineHeight: '1.4', letterSpacing: '-0.005em', fontWeight: '600' }],
        h4: ['20px', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '600' }],
        h5: ['18px', { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '500' }],
        h6: ['16px', { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '500' }],
        'body-large': ['18px', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        body: ['16px', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '1.5', letterSpacing: '0em', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '400' }],
      },
      spacing: {
        '13': '52px',
        '15': '60px',
        '17': '68px',
        '18': '72px',
        '19': '76px',
        '21': '84px',
        '22': '88px',
        '23': '92px',
        '25': '100px',
      },
      borderRadius: {
        '4xl': '36px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      screens: {
        'sm': '375px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1440px',
        '2xl': '1920px',
      },
      maxWidth: {
        '8xl': '90rem',
        '9xl': '100rem',
      },
    },
  },
  plugins: [],
};
