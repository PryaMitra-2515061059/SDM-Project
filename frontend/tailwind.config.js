/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kopibatin: {
          brown: '#593D32',
          'brown-dark': '#392820',
          'brown-light': '#87533C',
          orange: '#A8754F',
          'orange-dark': '#C07332',
          'orange-soft': '#FDF3E7',
          cream: '#F5EFE6',
          'cream-dark': '#EDE3D4',
          green: '#66805B',
          'green-soft': '#E7F4ED',
          red: '#D9534F',
          'red-soft': '#FDECEC',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(105, 61, 42, 0.06)',
        elevated: '0 16px 40px -8px rgba(105, 61, 42, 0.14)',
      },
    },
  },
  plugins: [],
};
