/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dusty: {
          50: '#fdf8f9',
          100: '#fbf0f3',
          200: '#f5e0e6',
          300: '#ecc7d1',
          400: '#dc9fb0',
          500: '#c47488',
          600: '#aa596e',
          700: '#8f4458',
          800: '#77394a',
          900: '#643240',
        },
        mauve: {
          950: '#160f13',
          900: '#21171d',
          850: '#2a1d24',
          800: '#382831',
          700: '#4e3945',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
