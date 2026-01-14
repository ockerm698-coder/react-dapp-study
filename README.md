# React DApp 学习项目

一个使用 TypeScript、Tailwind CSS v4 和 Webpack 5 构建的现代化 React DApp 学习项目，展示了构建去中心化应用的最佳实践。

## ✨ 特性

- ⚛️ **React 19** - 最新的 React 版本，支持并发特性
- 🔷 **TypeScript** - 完整的类型安全和智能提示
- 🎨 **Tailwind CSS v4** - 现代化的实用优先 CSS 框架（最新语法）
- 📦 **Webpack 5** - 优化的构建配置
  - 开发环境：热模块替换（HMR）和 React Fast Refresh
  - 生产环境：代码分割、Tree Shaking 和资源优化
- 🚀 **SWC** - 快速的 TypeScript/JSX 编译器
- 🧪 **测试**
  - **Jest** - 单元测试和集成测试
  - **Playwright** - 端到端测试
  - **jest-stare** - 精美的 HTML 测试报告
- 🎯 **代码质量**
  - **Biome** - 快速的代码检查和格式化工具
  - **EditorConfig** - 统一的编码风格
- 🔧 **开发体验**
  - React Router v7 路由管理
  - 自定义 Hooks（useImmer）
  - 组件化架构
  - 响应式侧边栏布局，支持收缩动画

## 📁 项目结构

```
react-dapp-study/
├── config/
│   └── webpack/
│       ├── webpack.development.js    # 开发环境 webpack 配置
│       └── webpack.production.js     # 生产环境 webpack 配置
├── public/
│   ├── index_dev.html               # 开发环境 HTML 模板
│   └── index_pro.html               # 生产环境 HTML 模板
├── src/
│   ├── components/
│   │   └── common/                  # 公共组件
│   │       ├── Header.tsx           # 头部组件
│   │       ├── Sidebar.tsx          # 侧边栏组件
│   │       ├── Footer.tsx           # 底部组件
│   │       ├── Loading.tsx          # 加载组件
│   │       └── PageNotFound.tsx     # 404 页面
│   ├── hooks/
│   │   └── useImmer.ts              # 自定义 Hooks
│   ├── layouts/
│   │   └── layout.tsx               # 主布局组件
│   ├── pages/
│   │   ├── Home.tsx                 # 首页
│   │   ├── CallbackDemo.tsx         # useCallback 演示
│   │   ├── WithCallback.tsx         # 使用 useCallback 的示例
│   │   └── WithoutCallback.tsx      # 不使用 useCallback 的示例
│   ├── routers/
│   │   └── index.tsx                # 路由配置
│   ├── styles/
│   │   └── tailwind.css             # Tailwind v4 入口文件
│   ├── utils/
│   │   ├── calculator.ts            # 计算工具
│   │   └── dom-helpers.ts           # DOM 辅助函数
│   └── index.tsx                    # 应用入口
├── tests/
│   ├── unit/                        # 单元测试
│   ├── e2e/                         # 端到端测试
│   └── setupTests.ts                # Jest 配置
├── tools/
│   └── index.js                     # 构建工具
├── .browserslistrc                  # 浏览器兼容性配置
├── .editorconfig                    # 编辑器配置
├── .swcrc                           # SWC 配置
├── biome.json                       # Biome 配置
├── jest.config.js                   # Jest 配置
├── playwright.config.ts             # Playwright 配置
├── postcss.config.js                # PostCSS 配置
├── tailwind.config.js               # Tailwind 配置
├── tsconfig.json                    # TypeScript 配置
└── webpack.config.js                # Webpack 入口

```

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- pnpm >= 10.24.0（推荐）

### 安装

```bash
# 克隆仓库
git clone https://github.com/ockerm698-coder/react-dapp-study.git

# 进入项目目录
cd react-dapp-study

# 安装依赖
pnpm install
```

### 开发

```bash
# 启动开发服务器（使用 webpack-dev-server）
pnpm start

# 开发环境构建
pnpm dev

# 应用将在 http://localhost:3000 运行
```

### 生产构建

```bash
# 生产环境构建
pnpm build

# 构建并分析打包体积
pnpm build:analyze

# 生成打包统计文件
pnpm build:stats
```

## 🧪 测试

### 单元测试（Jest）

```bash
# 运行所有测试
pnpm test

# 监听模式运行测试
pnpm test:watch

# 运行测试并生成覆盖率报告
pnpm test:coverage

# 生成 HTML 覆盖率报告
pnpm test:report
```

### 端到端测试（Playwright）

```bash
# 运行 E2E 测试
pnpm test:e2e

# 使用 UI 界面运行 E2E 测试
pnpm test:e2e:ui

# 有头模式运行 E2E 测试
pnpm test:e2e:headed

# 调试 E2E 测试
pnpm test:e2e:debug

# 查看测试报告
pnpm test:e2e:report
```

## 🎯 代码质量

```bash
# 使用 Biome 检查代码
pnpm biome:check

# 自动修复代码问题
pnpm biome:fix

# 格式化代码
pnpm biome:format

# 仅运行 Linter
pnpm biome:lint

# CI 模式运行 Biome
pnpm biome:ci
```

## 🔧 配置说明

### Webpack 配置

- **开发环境**
  - `eval-cheap-module-source-map` - 快速重构建
  - HMR 和 React Fast Refresh
  - `style-loader` - CSS 热重载
  - PostCSS 集成 Tailwind CSS v4

- **生产环境**
  - 完整的 source map 用于调试
  - 使用 `mini-css-extract-plugin` 提取 CSS
  - 使用 `css-minimizer-webpack-plugin` 压缩 CSS
  - 智能代码分割和 chunk 命名
  - 支持打包分析

### Tailwind CSS v4

本项目使用最新的 Tailwind CSS v4，采用新语法：

```css
/* 新的 @import 语法 */
@import "tailwindcss";

/* 使用 CSS 变量配置主题 */
@theme {
  --color-primary: #1890ff;
}

/* 基于层的自定义 */
@layer components {
  /* 自定义组件样式 */
}
```

### PostCSS 处理流程

CSS 处理管道包括：
1. `@tailwindcss/postcss` - Tailwind CSS v4 处理
2. `autoprefixer` - 自动添加浏览器前缀
3. `postcss-font-weight-names` - 字体粗细标准化
4. `postcss-preset-env` - 未来 CSS 特性支持（包括嵌套规则）

### 重要：CSS Loader 配置

项目在 `css-loader` 中使用了 `importLoaders: 1` 选项：

```javascript
{
  loader: 'css-loader',
  options: { importLoaders: 1 }
}
```

这确保通过 `@import` 导入的 CSS 文件（如 Tailwind）也会被 PostCSS 处理，这对 Tailwind CSS v4 正常工作至关重要。

## 📚 功能演示

### React 性能优化

- **useCallback 演示** (`/callback-demo`) - 展示 `useCallback` 对组件重渲染的影响
- **自定义 Hooks** - `useImmer` 用于配合 Immer 进行不可变状态更新

### UI 组件

- **响应式侧边栏** - 可折叠侧边栏，带平滑动画
  - 展开时宽度 240px，显示完整菜单标签
  - 收缩时宽度 80px，仅显示图标
  - 主内容区域自动调整左边距，使用 `transition-all` 实现平滑过渡
- **布局系统** - 包含头部、侧边栏、底部和内容区域的主布局
- **加载状态** - 基于 Suspense 的加载，使用自定义加载组件
- **404 页面** - 自定义页面未找到组件

## 🛠️ 技术栈

### 核心

- React 19.2.1
- React Router DOM 7.10.1
- TypeScript 5.9.3

### 构建工具

- Webpack 5.103.0
- SWC（快速 TypeScript/JSX 编译器）
- PostCSS 8.5.6

### 样式

- Tailwind CSS 4.1.18
- @tailwindcss/postcss 4.1.18
- Autoprefixer 10.4.23

### 测试

- Jest 30.2.0
- @swc/jest 0.2.39
- Playwright 1.57.0
- jest-stare 2.5.3

### 代码质量

- Biome 2.3.11
- EditorConfig

### 状态管理

- Immer 11.1.0

### 工具库

- Lodash-es 4.17.22

## 📝 脚本命令参考

| 命令 | 说明 |
|------|------|
| `pnpm start` | 启动开发服务器（带 HMR） |
| `pnpm dev` | 开发环境构建 |
| `pnpm build` | 生产环境构建 |
| `pnpm build:analyze` | 构建并分析打包 |
| `pnpm test` | 运行 Jest 测试 |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |
| `pnpm test:e2e` | 运行 Playwright E2E 测试 |
| `pnpm biome:check` | 检查代码质量 |
| `pnpm biome:fix` | 自动修复代码问题 |

## 🌐 浏览器支持

通过 `.browserslistrc` 配置：

```
> 0.5%
last 2 versions
Firefox ESR
not dead
```

## 📄 许可证

ISC

---

用 ❤️ 构建，用于学习 React DApp 开发
