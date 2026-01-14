import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Header 组件
 *
 * 顶部导航栏组件，包含：
 * - Logo/品牌名称
 * - 导航链接
 * - 用户操作区（可选）
 *
 * 使用 Tailwind CSS 实现响应式设计和现代UI
 */
export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-1000">
      <div className="max-w-screen-xl h-full mx-auto px-6 flex items-center justify-between">
        {/* Logo/品牌区域 */}
        <div className="flex items-center">
          <Link
            to="/"
            className="text-xl font-semibold text-primary hover:text-primary-hover transition-colors duration-300"
          >
            React DApp
          </Link>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 flex items-center gap-8 ml-12">
          <Link
            to="/"
            className="text-sm text-gray-800 hover:text-primary pb-1 border-b-2 border-transparent hover:border-primary transition-all duration-300"
          >
            首页
          </Link>
          <Link
            to="/callback-demo"
            className="text-sm text-gray-800 hover:text-primary pb-1 border-b-2 border-transparent hover:border-primary transition-all duration-300"
          >
            演示
          </Link>
        </nav>

        {/* 用户操作区 */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-primary text-white text-sm rounded cursor-pointer transition-all duration-300 hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30">
            连接钱包
          </button>
        </div>
      </div>
    </header>
  );
};
