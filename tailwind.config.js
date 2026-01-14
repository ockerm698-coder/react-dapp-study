/** @type {import('tailwindcss').Config} */
module.exports = {
  // 指定 Tailwind 扫描的文件路径
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index_dev.html",
    "./public/index_pro.html",
  ],
  theme: {
    extend: {
      // 可以在这里扩展默认主题
      colors: {
        primary: {
          DEFAULT: '#1890ff',
          hover: '#40a9ff',
          active: '#096dd9',
        },
        dark: {
          DEFAULT: '#001529',
          lighter: '#002140',
        }
      },
      spacing: {
        '18': '4.5rem',
      },
      zIndex: {
        '999': '999',
        '1000': '1000',
      }
    },
  },
  plugins: [],
}
