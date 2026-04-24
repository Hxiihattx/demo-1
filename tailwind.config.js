/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0F19',
        soft: '#F5F7FA',
        accent: '#2563EB',
        violet: '#7C3AED',
        border: '#CBD5E1'
      },
      boxShadow: {
        premium: '0 20px 60px rgba(11, 15, 25, 0.12)'
      },
      borderRadius: {
        premium: '24px'
      }
    }
  },
  plugins: []
};
