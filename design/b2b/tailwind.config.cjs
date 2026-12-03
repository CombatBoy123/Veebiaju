/** @type {import('tailwindcss').Config} */
module.exports = {
  // Klassid loetakse lehest (sh inline-skriptis lülitatavad klassid: hidden, rotate-180, bg-white/25 jne).
  content: ['./src/pages/index.astro'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serifLogo: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          orange: '#FF5E00',
          orangeHover: '#E05200',
          orangeTint: '#FFF4ED',
          ink: '#111318',
          muted: '#4B5563',
          border: '#E5E7EB',
        },
      },
    },
  },
  plugins: [],
};
