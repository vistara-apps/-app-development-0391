/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 55%)',
        accent: 'hsl(40, 90%, 50%)',
        bg: 'hsl(220, 25%, 98%)',
        surface: 'hsl(220, 30%, 100%)',
        text: 'hsl(210, 20%, 15%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.25, 0.8, 0.25, 1)',
        'base': '250ms cubic-bezier(0.25, 0.8, 0.25, 1)',
        'slow': '400ms cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
    },
  },
  plugins: [],
}