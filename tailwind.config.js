/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0f0f12',
        surface: '#18181c',
        'surface-hover': '#222228',
        border: '#2e2e36',
        'text-muted': '#a1a1aa',
        accent: '#6366f1',
        'accent-hover': '#818cf8',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
      },
    },
  },
  plugins: [],
}
