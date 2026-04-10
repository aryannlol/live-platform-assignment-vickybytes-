/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      colors: {
        midnight: '#121212',
        seafoam: '#EF4444',
        coral: '#2A2A2A',
        cloud: '#F5F5F5'
      },
      boxShadow: {
        card: '0 18px 36px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};
