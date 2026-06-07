/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        skyra: {
          ink: '#102129',
          charcoal: '#0B171D',
          navy: '#101C24',
          slate: '#253943',
          teal: '#1FB6A6',
          mint: '#DDF7F2',
          gold: '#E5A83A',
          coral: '#F06C54',
          cream: '#FFF8E8',
        },
      },
      boxShadow: {
        soft: '0 18px 54px rgba(10, 29, 36, 0.08)',
        lift: '0 24px 70px rgba(12, 28, 36, 0.16)',
        glow: '0 18px 45px rgba(31, 182, 166, 0.24)',
        mockup: '0 50px 100px -20px rgba(0, 0, 0, 0.5), 0 30px 60px -30px rgba(0, 0, 0, 0.6)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
