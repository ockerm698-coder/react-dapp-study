/**
 * 应用入口文件
 *
 * 作用：
 * - 初始化 React 应用
 * - 配置全局路由
 * - 挂载根组件到 DOM
 *
 * 文件结构说明：
 * 1. 导入必要的依赖
 * 2. 定义根组件 App
 * 3. 获取 DOM 容器并渲染应用
 */

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "@/routers";
import "./styles/tailwind.css";

/**
 * 根组件
 *
 * 作用：
 * - 包裹整个应用
 * - 提供路由上下文（BrowserRouter）
 * - 引入全局路由配置（AppRouter）
 *
 * BrowserRouter 说明：
 * - 使用 HTML5 的 history API（pushState、replaceState 等）
 * - 提供干净的 URL（不带 # 号）
 * - 需要服务器配置支持（所有路由都返回 index.html）
 *
 * 其他路由器选择：
 * - HashRouter: 使用 URL 的 hash 部分（#/path），无需服务器配置
 * - MemoryRouter: 不依赖浏览器历史记录，常用于测试或 React Native
 */
const App = () => {
  return (
    <BrowserRouter>
      {/* AppRouter 包含所有的路由配置 */}
      <AppRouter />
    </BrowserRouter>
  );
};

// 获取 HTML 中的根 DOM 节点
// getElementById 返回的是 HTMLElement | null
const container = document.getElementById("app");




// 容器节点不存在时抛出错误
// 这是一个防御性编程的做法，确保 DOM 节点存在才能继续执行
if (!container) {
  throw new Error("Failed to find root element!");
}

/**
 * 创建 React 根节点
 *
 * React 18 的新 API：
 * - createRoot: 创建一个根节点，用于渲染 React 组件树
 * - 替代了 React 17 的 ReactDOM.render()
 * - 支持并发特性（Concurrent Features）
 *
 * 并发特性包括：
 * - 自动批处理（Automatic Batching）
 * - Transitions
 * - Suspense 改进
 */
const root = createRoot(container);

/**
 * 渲染应用到 DOM
 *
 * root.render() 说明：
 * - 将 React 组件树渲染到指定的 DOM 容器中
 * - 首次渲染会替换容器内的所有内容
 * - 后续渲染会进行高效的 DOM diff 和更新
 *
 * 注意：
 * - React 18 中不再推荐使用 <React.StrictMode> 包裹
 *   因为严格模式会在开发环境下双重渲染组件
 * - 如果需要严格模式，可以这样包裹：
 *   root.render(<React.StrictMode><App /></React.StrictMode>)
 */
root.render(<App />);
