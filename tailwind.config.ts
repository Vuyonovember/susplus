import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ["class"],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#10B981', // Emerald-500 - Main brand color
          dark: '#059669',    // Emerald-600 - Darker shade for hover states
          light: '#34D399',   // Emerald-400 - Lighter shade
          subtle: '#D1FAE5',  // Emerald-100 - Subtle background
        },
        secondary: {
          DEFAULT: '#3B82F6', // Blue-500 - Secondary accent
          dark: '#2563EB',    // Blue-600
        },
        background: {
          DEFAULT: '#0F172A', // Slate-900 - Dark background
          light: '#1E293B',   // Slate-800 - Lighter dark
          lighter: '#334155', // Slate-700 - Even lighter
        },
        foreground: {
          DEFAULT: '#F8FAFC', // Slate-50 - Main text
          muted: '#94A3B8',   // Slate-400 - Muted text
          subtle: '#475569',  // Slate-600 - Subtle text
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        destructive: {
          DEFAULT: '#EF4444',
          foreground: '#F8FAFC',
        },
        muted: {
          DEFAULT: '#1E293B',
          foreground: '#94A3B8',
        },
        accent: {
          DEFAULT: '#10B981',
          foreground: '#F8FAFC',
        },
        popover: {
          DEFAULT: '#0F172A',
          foreground: '#F8FAFC',
        },
        card: {
          DEFAULT: '#1E293B',
          foreground: '#F8FAFC',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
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
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
};

export default config;
