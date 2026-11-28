/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        forest: {
          DEFAULT: '#003B25', // Primary background: Deep forest green
          dark: '#002B1B',    // Dark background: Very deep green
          light: '#004D31',
          muted: '#005C3B',
        },
        navy: {
          DEFAULT: '#003B25', // Remapped to Deep Forest Green
          dark: '#002B1B',    // Very Deep Green
          light: '#004D31',
          muted: '#005C3B',
        },
        pine: {
          DEFAULT: '#003B25',
          dark: '#002B1B',
          light: '#004D31',
        },
        sunset: {
          DEFAULT: '#FFD32A', // Golden Yellow from FlyRoot logo
          hover: '#E5BD19',
          light: '#FFF9D6',
        },
        gold: {
          DEFAULT: '#FFD32A',
          hover: '#E5BD19',
        },
        warmWhite: '#FFF7F0', // Primary accent / text: Warm Off-White from FlyRoot logo
        lightBg: '#003B25',
        sectionAlt: '#002B1B',
        softTeal: {
          DEFAULT: '#FFD32A',
          light: 'rgba(255, 211, 42, 0.15)',
          dark: '#E5BD19',
        },
        lightBeige: '#FFF7F0',
        borderSoft: 'rgba(255, 247, 240, 0.12)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        montserrat: ['"Montserrat"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 43, 27, 0.25), 0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        'premium': '0 20px 40px -12px rgba(0, 43, 27, 0.4), 0 2px 6px 0 rgba(0, 0, 0, 0.1)',
        'glow': '0 0 25px rgba(255, 211, 42, 0.45)',
        'card': '0 2px 14px 0 rgba(0, 43, 27, 0.2)',
        'card-hover': '0 22px 35px -8px rgba(0, 43, 27, 0.5), 0 2px 6px 0 rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
