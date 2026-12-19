export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#dceaff',
          200: '#bfd5fb',
          500: '#2563eb',
          600: '#1155e6',
          700: '#0d44bf',
        },
      },
      boxShadow: {
        soft: '0 2px 10px rgba(15, 23, 42, 0.04)',
        card: '0 10px 30px rgba(17, 85, 230, 0.08)',
        cta: '0 16px 36px rgba(17, 85, 230, 0.25)',
      },
    },
  },
  plugins: [],
};
