import type React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Sidebar 组件
 *
 * 侧边栏导航组件，包含：
 * - 可折叠功能（状态由父组件 MainLayout 管理）
 * - 导航菜单
 * - 当前路由高亮
 *
 * 使用 Tailwind CSS 实现响应式侧边栏
 *
 * Props:
 * - collapsed: 侧边栏是否收缩（true = 80px, false = 240px）
 * - onToggle: 切换收缩状态的回调函数
 */

interface MenuItem {
  path: string;
  label: string;
  icon?: string;
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems: MenuItem[] = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/callback-demo', label: 'useCallback 演示', icon: '⚡' },
];

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-16 bottom-0 bg-dark overflow-hidden transition-all duration-300 z-999 ${
        collapsed ? 'w-20' : 'w-60'
      }`}
    >
      {/* 折叠按钮 */}
      <div className="p-4 text-right">
        <button
          type="button"
          onClick={onToggle}
          className="w-8 h-8 bg-white/10 text-white rounded cursor-pointer transition-all duration-300 hover:bg-white/20 text-base"
          aria-label={collapsed ? '展开侧边栏' : '收起侧边栏'}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* 菜单列表 */}
      <nav className="flex flex-col gap-1 p-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-4 py-3 rounded transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? 'text-white bg-primary'
                  : 'text-white/65 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.icon && (
                <span className="text-lg min-w-[24px] inline-flex items-center justify-center">
                  {item.icon}
                </span>
              )}
              {!collapsed && (
                <span className="ml-3 text-sm">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
