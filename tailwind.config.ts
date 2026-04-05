import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Lexend', 'sans-serif'],
        headline: ['Lexend', 'sans-serif'],
        code: ['Lexend', 'sans-serif'],
      },
      colors: {
        background: '#0b0f14',
        foreground: '#e6edf3',
        card: {
          DEFAULT: '#111927',
          foreground: '#e6edf3',
        },
        popover: {
          DEFAULT: '#111927',
          foreground: '#e6edf3',
        },
        primary: {
          DEFAULT: '#00f5d4',
          foreground: '#0b0f14',
        },
        secondary: {
          DEFAULT: '#111927',
          foreground: '#00f5d4',
        },
        muted: {
          DEFAULT: '#1c2533',
          foreground: '#8b949e',
        },
        accent: {
          DEFAULT: '#9ef01a',
          foreground: '#0b0f14',
        },
        destructive: {
          DEFAULT: '#ff3d5a',
          foreground: '#ffffff',
        },
        border: '#1f2937',
        input: '#1f2937',
        ring: '#00f5d4',
        chart: {
          '1': '#00f5d4',
          '2': '#9ef01a',
          '3': '#ff3d5a',
          '4': '#fbbf24',
          '5': '#8b5cf6',
        },
        sidebar: {
          DEFAULT: '#0b0f14',
          foreground: '#8b949e',
          primary: '#00f5d4',
          'primary-foreground': '#0b0f14',
          accent: '#111927',
          'accent-foreground': '#00f5d4',
          border: '#1f2937',
          ring: '#00f5d4',
        },
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'pulse-cyan': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.05)' },
        },
        'scan': {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-cyan': 'pulse-cyan 2s infinite',
        'scan': 'scan 3s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;