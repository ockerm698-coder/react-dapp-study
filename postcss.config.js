module.exports = {
  plugins: [
    require('@tailwindcss/postcss'), // Tailwind CSS v4 PostCSS 插件
    require('autoprefixer'), // 自动添加浏览器前缀
    require('postcss-font-weight-names'), // 会自动将字体粗细（bold，normal，light等）转成标准的数值，兼容性更好
    require('postcss-preset-env')({ // 允许使用未来的 CSS 特性
      stage: 1, // 指定要启用的 CSS 特性阶段（0-4）
      features: {
        'nesting-rules': true, // 启用嵌套规则支持
      },
    }),
  ]
}
