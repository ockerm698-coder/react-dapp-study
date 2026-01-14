const { resolve } = require('./tools/index'); // 导入共享的路径解析工具
const { merge } = require('webpack-merge'); // webpack 配置合并工具

// 基础配置：所有环境共享的配置
const baseConfig = {
  entry: {
    main: resolve('src/index.tsx'),// 入口文件
  },
  // output: 输出配置，指定打包后的文件输出位置和名称
  output: {
    // path: 输出文件的存放目录（绝对路径）
    path: resolve('dist'),
    // clean: 每次打包前清空 dist 目录
    clean: true,
    // publicPath: 公共路径（CDN 或服务器路径）
    publicPath: '/',
  },
  // resolve: webpack 模块解析配置
  resolve: {
    // extensions: 自动解析的文件扩展名
    // 作用：import 时可以省略这些扩展名，webpack 会按顺序尝试匹配
    // 例如: import App from './App'
    //       会依次查找 App.tsx → App.ts → App.jsx → App.js → App.json
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],

    // alias: 路径别名配置，用于简化模块导入路径
    alias: {
      // '@' 指向 src 目录
      // 使用示例: import Button from '@/components/Button'
      // 等价于:   import Button from 'src/components/Button'
      '@': resolve('src'),

      // '@components' 指向 src/components 目录
      // 使用示例: import Button from '@components/Button'
      '@components': resolve('src/components'),

      // '@utils' 指向 src/utils 目录
      // 使用示例: import { helper } from '@utils/helper'
      '@utils': resolve('src/utils'),

      // '@hooks' 指向 src/hooks 目录
      // 使用示例: import { useCustomHook } from '@hooks/useCustomHook'
      '@hooks': resolve('src/hooks'),

      // '@layouts' 指向 src/layouts 目录
      // 使用示例: import MainLayout from '@layouts/MainLayout'
      '@layouts': resolve('src/layouts'),

      // '@pages' 指向 src/pages 目录
      // 使用示例: import { Home } from '@pages/index'
      '@pages': resolve('src/pages'),

      // '@abis' 指向 src/abis 目录
      // 使用示例: import ContractABI from '@abis/Contract.json'
      '@abis': resolve('src/abis'),

      // '@routers' 指向 src/routers 目录
      // 使用示例: import { ROUTES } from '@routers/index'
      '@routers': resolve('src/routers'),
    },
  }
};

// 导出函数：根据不同的开发模式选择对应的配置文件
// env: 环境变量对象
// argv: 命令行参数对象，包含 mode 等信息
module.exports = (env, argv) => {
  // 获取当前模式：development 或 production
  // 默认为 development
  const mode = argv.mode || 'development';

  // 根据模式加载对应的环境配置文件
  // development -> config/webpack/webpack.development.js
  // production -> config/webpack/webpack.production.js
  const envConfig = require(`./config/webpack/webpack.${mode}.js`);

  // 使用 webpack-merge 合并基础配置和环境配置
  // merge 会智能合并配置对象，数组会合并，对象会深度合并
  return merge(baseConfig, envConfig);
};
