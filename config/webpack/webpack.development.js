const HtmlWebpackPlugin = require('html-webpack-plugin'); // HTML 处理插件
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin'); // React Fast Refresh 插件
const { resolve } = require('../../tools/index'); // 导入共享的路径解析工具

module.exports = {
  // mode: 指定 webpack 的模式
  // development 会启用开发相关的优化（如更详细的错误信息）
  mode: 'development',

  // devtool: source map 生成方式
  // eval-cheap-module-source-map: 开发环境推荐，构建快，调试友好
  devtool: 'eval-cheap-module-source-map',

  // output: 输出配置（会与基础配置合并）
  output: {
    // filename: 开发环境使用简单的文件名，无需 hash
    filename: '[name].js',
    // chunkFilename: 代码分割产生的 chunk 文件名
    chunkFilename: '[name].chunk.js',
  },

  // devServer: webpack-dev-server 开发服务器配置
  devServer: {
    // port: 开发服务器监听的端口号
    port: 3000,
    // hot: 启用热模块替换（HMR），修改代码后自动刷新页面
    hot: true,
    // open: 启动后自动打开浏览器
    open: true,
    // historyApiFallback: SPA 路由回退配置
    // 当访问不存在的路径时，返回 index.html，让前端路由处理
    // 这样 React Router 的 404 页面才能正常工作
    // 部署时：需要在实际的 Web 服务器（Nginx/Apache/Express 等）上配置 SPA 路由回退
    historyApiFallback: true,
    // static: 配置静态文件服务
    static: {
      // directory: 指定静态文件目录
      // 服务 public 目录中的静态资源（图片、字体等）
      directory: resolve('public'),
    },
  },
  // plugins: webpack 插件配置
  plugins: [
    // HtmlWebpackPlugin: 自动生成 HTML 文件并注入打包后的 JS
    new HtmlWebpackPlugin({
      // template: HTML 模板文件路径
      // 根据模式选择不同的模板：开发模式用 index_dev.html，生产模式用 index_pro.html
      template: resolve(`public/index_dev.html`),
      // filename: 输出的 HTML 文件名
      filename: 'index.html',
      // inject: 自动注入所有打包后的资源（JS、CSS）
      // 'body' = 将 script 标签注入到 </body> 之前
      inject: 'body',
      // minify: 是否压缩 HTML（生产模式下压缩）
      minify: false,
      favicon: resolve('public/favicon.ico'), // 网站图标
    }),
    // ReactRefreshWebpackPlugin: 启用 React Fast Refresh (热更新)
    new ReactRefreshWebpackPlugin(),
  ],
  // module: webpack 模块处理配置
  module: {
    rules: [
      // TypeScript/TSX 处理规则（开发环境配置）
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
          options: {
            // 这些配置会与 .swcrc 合并，这里的优先级更高
            jsc: {
              transform: {
                react: {
                  development: true,  // 开发模式：启用 React 开发工具
                  refresh: true,      // 开启 React Fast Refresh（热更新）
                },
              },
            },
            minify: false,  // 开发环境不压缩代码，便于调试
          },
        },
      },
      // CSS 处理规则
      {
        // 匹配所有 .css 文件
        test: /\.css$/,
        // 使用 loader 处理 CSS（从右到左执行）
        use: [
          // style-loader: 将 CSS 注入到 DOM 的 <style> 标签中
          // 开发环境使用，支持热更新（HMR）
          'style-loader',
          // css-loader: 解析 CSS 文件中的 @import 和 url()
          // importLoaders: 1 - 告诉 css-loader 在处理 @import 时，
          // 被 import 的文件也要经过后面的 1 个 loader（postcss-loader）
          // 对 Tailwind 很重要：tailwind.css 中的 @import "tailwindcss" 需要被 postcss 处理
          {loader:'css-loader', options: {importLoaders:1}},
          // postcss-loader: 使用 PostCSS 处理 CSS
          // 会自动读取 postcss.config.js 配置
          'postcss-loader',
        ],
      },
    ],
  },

}