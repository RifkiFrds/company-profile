export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1F3A', 800: '#0E2749', 700: '#13315C', 600: '#1B4079' },
        amber: { DEFAULT: '#D97706', light: '#F59E0B', soft: '#FEF3C7' },
        slateink: '#4A5568',
        charcoal: '#0F172A',
        mist: '#F5F7FA',
        line: '#E2E8F0',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,58,0.04), 0 8px 24px -12px rgba(11,31,58,0.12)',
        lift: '0 18px 40px -18px rgba(11,31,58,0.28)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        toastIn: { '0%': { opacity: 0, transform: 'translateY(16px) scale(.97)' }, '100%': { opacity: 1, transform: 'translateY(0) scale(1)' } },
        growBar: { '0%': { transform: 'scaleY(0)' }, '100%': { transform: 'scaleY(1)' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: .6 }, '75%,100%': { transform: 'scale(2.2)', opacity: 0 } },
      },
      animation: {
        fadeUp: 'fadeUp .55s cubic-bezier(.22,.61,.36,1) both',
        fadeIn: 'fadeIn .4s ease both',
        toastIn: 'toastIn .35s cubic-bezier(.22,.61,.36,1) both',
        growBar: 'growBar .8s cubic-bezier(.22,.61,.36,1) both',
        ping2: 'ping2 2s cubic-bezier(0,0,.2,1) infinite',
      },
    },
  },
  plugins: [],
};
