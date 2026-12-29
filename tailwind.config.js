/** Tailwind build for the Hwang Chiseok site. Rebuild: npm run build:css */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        hanji: '#F9F6F0',
        'hanji-dark': '#EFEAE0',
        ink: '#1E293B',
        'ink-muted': '#5A6577',
        borderline: '#DFD8C8',
        indigo: '#1E293B',
        seal: '#9B2C2C',
        'antique-gold': '#B7950B',
        // Darker gold for small text (WCAG AA contrast on hanji/white)
        'gold-ink': '#7D6407',
      },
      fontFamily: {
        serif: ['"Noto Serif KR"', 'Georgia', 'serif'],
        sans: ['"Noto Sans KR"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
