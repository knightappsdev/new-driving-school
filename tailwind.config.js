/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#1e40af',
          600: '#1d4ed8',
          900: '#1e3a8a'
        },
        secondary: {
          500: '#64748b',
          600: '#475569'
        },
        accent: {
          500: '#f59e0b',
          600: '#d97706'
        },
        success: {
          500: '#10b981',
          600: '#059669'
        }
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
