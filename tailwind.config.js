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
        accent: '#B45309',
        'accent-light': '#F59E0B',
        'accent-hover': '#92400E',
        'herb': '#065F46',
        'warm-bg': '#FAFAF7',
        'dark-bg': '#1C1917',
        'dark-card': '#292524',
        'dark-border': '#44403C',
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(28,25,23,0.07), 0 4px 16px rgba(28,25,23,0.06)',
        'card-hover': '0 4px 8px rgba(28,25,23,0.09), 0 12px 32px rgba(28,25,23,0.10)',
        'warm-btn': '0 4px 14px rgba(180,83,9,0.30)',
        'warm-btn-hover': '0 6px 20px rgba(180,83,9,0.42)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
