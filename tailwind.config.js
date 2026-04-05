/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fintech: {
          bg: '#f1f5f9',
          surface: '#ffffff',
          ink: '#0f172a',
          muted: '#475569',
          border: '#e2e8f0',
          accent: '#0ea5e9',
          success: '#22c55e',
          danger: '#ef4444'
        }
      },
      boxShadow: {
        card: '0 8px 24px -18px rgba(15, 23, 42, 0.35)'
      }
    }
  },
  plugins: []
};