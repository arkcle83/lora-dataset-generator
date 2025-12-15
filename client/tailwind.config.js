/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0b0f19',
        'bg-secondary': '#1a1f2e',
        'bg-card': '#151a28',
        'accent-blue': '#2563eb',
        'accent-violet': '#7c3aed',
        'text-primary': '#e2e8f0',
        'text-secondary': '#94a3b8',
        'border-color': '#334155',
        'success': '#10b981',
        'error': '#ef4444',
      }
    },
  },
  plugins: [],
}
