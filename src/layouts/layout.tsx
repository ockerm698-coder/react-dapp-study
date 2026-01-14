import type React from 'react';
import { Suspense, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header, Sidebar, Footer, Loading } from '@/components/common';

/**
 * MainLayout 组件
 *
 * 主要布局框架，包含：
 * - Header: 顶部导航栏（固定定位）
 * - Sidebar: 左侧侧边栏（固定定位，支持收缩）
 * - Main Content: 主内容区域（使用 Outlet 渲染子路由，左边距随侧边栏动态调整）
 * - Footer: 底部信息栏
 * - Suspense: 支持懒加载路由，显示 Loading 组件
 *
 * 使用 Tailwind CSS 实现响应式布局
 *
 * 布局结构：
 * ┌─────────────────────────┐
 * │        Header           │ (固定顶部)
 * ├────────┬────────────────┤
 * │        │                │
 * │ Side   │   Suspense     │
 * │ bar    │   ├─ Loading   │ (懒加载时显示)
 * │        │   └─ Outlet    │ (子路由内容)
 * │        │                │
 * ├────────┴────────────────┤
 * │        Footer           │
 * └─────────────────────────┘
 *
 * 侧边栏收缩说明：
 * - collapsed = false: 侧边栏宽度 240px (w-60)，主内容左边距 240px (ml-60)
 * - collapsed = true:  侧边栏宽度 80px  (w-20)，主内容左边距 80px  (ml-20)
 * - 使用 transition-all 实现平滑过渡动画
 *
 * 使用方式：
 * ```tsx
 * <Routes>
 *   <Route path="/" element={<MainLayout />}>
 *     <Route index element={<Home />} />
 *     <Route path="about" element={<About />} />
 *   </Route>
 * </Routes>
 * ```
 */
export const MainLayout: React.FC = () => {
  // 侧边栏收缩状态管理
  // collapsed = true: 收缩状态（宽度 80px）
  // collapsed = false: 展开状态（宽度 240px）
  const [collapsed, setCollapsed] = useState(false);

  // 切换侧边栏收缩状态
  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 顶部导航栏 */}
      <Header />

      {/* 内容区域容器 */}
      <div className="flex flex-1 mt-16">
        {/* 左侧边栏 - 传入收缩状态和切换函数 */}
        <Sidebar collapsed={collapsed} onToggle={toggleCollapse} />

        {/* 主内容区域 - 根据侧边栏状态动态调整左边距 */}
        <main className={`flex-1 flex flex-col transition-all duration-300 min-h-[calc(100vh-4rem)] ${
          collapsed ? 'ml-20' : 'ml-60'
        }`}>
          {/* Outlet 用于渲染子路由组件，使用 Suspense 包裹以支持懒加载 */}
          <div className="flex-1 p-6 bg-gray-50 min-h-[calc(100vh-4rem-12.5rem)]">
            <Suspense fallback={<Loading />}>
              <Outlet />
            </Suspense>
          </div>

          {/* 底部信息栏 */}
          <Footer />
        </main>
      </div>
    </div>
  );
};
