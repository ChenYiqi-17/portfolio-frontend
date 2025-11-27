/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Noto Serif SC', 'Songti SC', 'SimSun', 'serif'],
        sans: ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      colors: {
        // 东方美学色彩体系
        ink: {
          50: '#fafafa',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        // 宣纸色
        paper: {
          50: '#fefdfb',
          100: '#fdfbf7',
          200: '#faf6ed',
          300: '#f5efe0',
          400: '#ede4cd',
          500: '#e0d4b8',
        },
        // 朱红色
        vermilion: {
          50: '#fef4f2',
          100: '#fde7e2',
          200: '#fcd2ca',
          300: '#f9b3a5',
          400: '#f38672',
          500: '#e85d47',
          600: '#d4412b',
          700: '#b23420',
          800: '#932e1e',
          900: '#7a2b1f',
        },
        // 青瓷色
        celadon: {
          50: '#f4f9f7',
          100: '#dbece5',
          200: '#b7d8cc',
          300: '#8bbfad',
          400: '#62a28c',
          500: '#488672',
          600: '#386b5b',
          700: '#30564b',
          800: '#2a463e',
          900: '#253b35',
        },
        // 古铜金
        bronze: {
          50: '#fdfaf5',
          100: '#fbf3e6',
          200: '#f5e4c8',
          300: '#edd0a0',
          400: '#e3b56e',
          500: '#d99c4a',
          600: '#c98339',
          700: '#a86630',
          800: '#87512d',
          900: '#6e4328',
        },
        // 靛蓝
        indigo: {
          50: '#f5f7fa',
          100: '#ebeef3',
          200: '#d2dae5',
          300: '#aabbce',
          400: '#7d96b2',
          500: '#5c7898',
          600: '#48607e',
          700: '#3b4e66',
          800: '#344356',
          900: '#2f3a49',
        }
      },
      backgroundImage: {
        'ink-wash': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'elegant': '0 4px 20px -2px rgba(28, 25, 23, 0.08)',
        'lifted': '0 20px 40px -15px rgba(28, 25, 23, 0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
