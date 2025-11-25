/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B1120', // Deep Navy / Slate 950
        secondary: '#94a3b8', // Slate 400 (Muted text)
        accent: '#D4AF37', // Gold
        highlight: '#334155', // Slate 700 (Cards/Sections)
        dark: '#020617', // Darker background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-mesh': "url('https://grainy-gradients.vercel.app/noise.svg')", // Optional texture
      }
    },
  },
  plugins: [],
}
