/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#16845B',
          dark: '#104D3B',
        },
        background: '#F8FAF9',
        surface: '#FFFFFF',
        accent: '#E5F5ED',
        ink: '#202B27',
        muted: '#68756F',
        border: '#E3EAE6',
        success: '#16845B',
        warning: '#B7791F',
        danger: '#C0392B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        container: '1840px',
      },
      borderRadius: {
        card: '14px',
        hero: '18px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 77, 59, 0.05), 0 6px 20px rgba(32, 43, 39, 0.04)',
        'card-hover': '0 4px 12px rgba(16, 77, 59, 0.08), 0 12px 28px rgba(32, 43, 39, 0.07)',
      },
    },
  },
  plugins: [],
};
