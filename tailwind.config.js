/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sonar: {
          dark: '#0B0D14',    // The deepest background black/slate
          slate: '#1A1D27',   // Background for the View Cards
          accent: '#0A84FF',  // Blue used for hover states and progress
          white: '#F8F9FA',   // High-contrast text
          gray: '#A1A7B3',    // Lower-contrast text (descriptions)
          glow: {
            warm: '#4C3B24',  // The specific dusk gold/bronze for the title
            red: '#FF453A',   // The specific red glow for the "Scanning" dot
          }
        }
      }
    },
  },
  plugins: [],
}