const HtmlWebpackPlugin = require('html-webpack-plugin'); // HTML 处理插件
const MiniCssExtractPlugin = require('mini-css-extract-plugin'); // CSS 提取插件
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin'); // CSS 压缩插件
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer'); // Bundle 分析插件
const { resolve } = require('../../tools/index'); // 导入共享的路径解析工具

module.exports = {
  // mode: 指定 webpack 的模式
  // production 会启用生产环境优化（Tree Shaking、代码压缩等）
  mode: 'production',

  // devtool: source map 生成方式
  // source-map: 生成完整的 source map 文件，便于生产环境调试
  devtool: 'source-map',

  // output: 输出配置（会与基础配置合并）
  output: {
    // filename: 使用 contenthash 确保文件内容变化时 hash 也变化
    // 实现长期缓存策略
    filename: 'js/[name].[contenthash:8].js',
    // chunkFilename: 代码分割产生的 chunk 文件名
    chunkFilename: 'js/[name].[contenthash:8].chunk.js',
    // assetModuleFilename: 资源文件的输出路径
    assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
  },

  // plugins: webpack 插件配置
  plugins: [
    // HtmlWebpackPlugin: 自动生成 HTML 文件并注入打包后的 JS
    new HtmlWebpackPlugin({
      // template: HTML 模板文件路径
      // 根据模式选择不同的模板：开发模式用 index_dev.html，生产模式用 index_pro.html
      template: resolve(`public/index_pro.html`),
      // filename: 输出的 HTML 文件名
      filename: 'index.html',
      // inject: 自动注入所有打包后的资源（JS、CSS）
      // 'body' = 将 script 标签注入到 </body> 之前
      inject: 'body',
      // minify: 是否压缩 HTML（生产模式下压缩）
      minify: {
        removeComments: true,              // 移除注释
        collapseWhitespace: true,          // 移除空格
        removeAttributeQuotes: true,       // 移除属性引号
      },
      favicon: resolve('public/favicon.ico'), // 网站图标
    }),
    // MiniCssExtractPlugin: 将 CSS 提取到独立文件
    // 生产环境使用，实现 CSS 和 JS 并行加载，提升性能
    new MiniCssExtractPlugin({
      // filename: CSS 文件输出路径和名称
      // [name]: entry 名称
      // [contenthash:8]: 根据内容生成 8 位 hash，用于缓存优化
      filename: 'css/[name].[contenthash:8].css',
      // chunkFilename: 非入口 chunk 文件的名称（代码分割产生的 CSS）
      chunkFilename: 'css/[name].[contenthash:8].chunk.css',
    }),
    // BundleAnalyzerPlugin: 分析打包后的文件大小和构成
    // 帮助优化 bundle 体积，识别哪些模块占用空间最大
    new BundleAnalyzerPlugin({
      // analyzerMode: 分析报告的生成模式
      // 'server': 启动 HTTP 服务器显示报告（自动打开浏览器）
      // 'static': 生成静态 HTML 文件
      // 'json': 生成 JSON 数据文件
      // 'disabled': 禁用插件
      analyzerMode: process.env.ANALYZE ? 'server' : 'disabled',
      // openAnalyzer: 是否自动在浏览器中打开报告
      openAnalyzer: process.env.ANALYZE === 'true',
      // reportFilename: 静态报告文件的输出路径
      reportFilename: '../bundle-analyzer-report.html',
      // statsFilename: JSON 数据文件的输出路径
      statsFilename: '../bundle-stats.json',
      // generateStatsFile: 是否生成 stats JSON 文件
      generateStatsFile: false,
      // logLevel: 日志级别 ('info', 'warn', 'error', 'silent')
      logLevel: 'info',
    }),
  ],
  // module: webpack 模块处理配置
  module: {
    rules: [
      // TypeScript/TSX 处理规则（生产环境配置）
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
                  development: false,  // 生产模式：禁用 React 开发工具
                  refresh: false,       // 生产环境禁用 React Refresh
                },
              },
            },
            minify: true,  // 生产环境启用代码压缩
          },
        },
      },
      // CSS 处理规则
      {
        // 匹配所有 .css 文件
        test: /\.css$/,
        // 使用 loader 处理 CSS（从右到左执行）
        use: [
          // MiniCssExtractPlugin.loader: 将 CSS 提取到独立文件
          // 替代 style-loader，不将 CSS 注入到 JS 中
          MiniCssExtractPlugin.loader,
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
  // optimization: webpack 优化配置
  optimization: {
    // minimize: 是否压缩代码（production 模式默认为 true）
    minimize: true,

    // minimizer: 代码压缩器配置
    minimizer: [
      `...`, // 保留 webpack 默认的压缩器（如 TerserPlugin 压缩 JS），swc的压缩技术没有webpack自带的terser好，不建议关闭。
      // CssMinimizerPlugin: 压缩 CSS 文件
      // 移除注释、空格，优化选择器等
      new CssMinimizerPlugin(),
    ],

    // splitChunks: 代码分割配置
    // 将公共依赖提取到单独的 chunk，优化缓存
    splitChunks: {
      chunks: 'all',  // 对所有类型的 chunk 进行分割
      minSize: 70000, // 最小尺寸70KB，超过该值才会被分割
      maxSize: 150000, // 最大尺寸150KB，超过该值会尝试进一步分割，但不一定能分割成功
      cacheGroups: {
        // 将 node_modules 中的代码提取到 vendors chunk
        vendors: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          priority: 10,  // 优先级
        },
        // 提取被多次引用的公共代码
        common: {
          minChunks: 2,  // 至少被引用 2 次
          name: 'common',
          priority: 5, // 优先级
          reuseExistingChunk: true,  // 复用已存在的 chunk
        },
      },
    },

    // runtimeChunk: 将 webpack 运行时代码提取到单独文件
    // 避免每次修改代码都导致 vendors chunk 的 hash 变化
    runtimeChunk: {
      name: 'runtime',
    },
  },

  // performance: 性能提示配置
  performance: {
    // hints: 当资源超过限制时的提示方式
    // 可选值：
    //   'warning' - 超过限制时显示警告（不会中断构建）
    //   'error'   - 超过限制时显示错误（会中断构建）
    //   false     - 禁用性能提示
    hints: 'warning',
    // maxEntrypointSize: 入口文件的最大体积（字节）
    maxEntrypointSize: 512000,  // 500KB
    // maxAssetSize: 单个资源文件的最大体积
    maxAssetSize: 512000,  // 500KB
  },

}