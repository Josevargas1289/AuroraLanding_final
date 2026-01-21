/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        skola: {
          indigo: '#6560F0',
          cyan: '#1FB1E6',
          teal: '#06B48A',
          navy: '#222145',
          bg: '#0B0C14',
          surface: '#111326',
          text: '#EAF0FF',
          muted: '#AEB6D3',
          border: 'rgba(234, 240, 255, 0.12)',
          yellow: '#F6E613',
          orange: '#E6511F',
          red: '#B40635'
        }
      },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,0.35)' },
      borderRadius: { '2xl': '1.25rem' }
    }
  },
  plugins: []
}
