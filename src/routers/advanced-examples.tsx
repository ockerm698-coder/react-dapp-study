/**
 * 高级路由配置示例
 *
 * 这个文件展示了几种更高级的路由组织方式
 * 当项目规模变大时，可以参考这些模式
 */

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// ============================================
// 方案 1: 路由懒加载（推荐用于大型应用）
// ============================================

/**
 * 懒加载组件
 *
 * 优点：
 * - 减少初始加载时间
 * - 代码分割，按需加载
 * - 提升首屏性能
 *
 * 使用场景：
 * - 页面组件较大
 * - 某些页面访问频率低
 */

// 使用 React.lazy 懒加载组件
const HomePage = lazy(() => import("../pages/Home"));
const CallbackDemoPage = lazy(() => import("../pages/CallbackDemo"));

// 加载中组件
const LoadingFallback = () => (
  <div style={{ padding: "40px", textAlign: "center" }}>
    <div>加载中...</div>
  </div>
);

// 路由配置（懒加载版本）
export const LazyAppRouter = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/callback-demo" element={<CallbackDemoPage />} />
      </Routes>
    </Suspense>
  );
};

// ============================================
// 方案 2: 路由分模块管理
// ============================================

/**
 * 按业务模块划分路由
 *
 * 适用场景：
 * - 大型项目（100+ 页面）
 * - 多个业务模块
 * - 团队协作开发
 *
 * 文件结构：
 * routers/
 * ├── index.tsx           # 主路由入口
 * ├── user.routes.tsx     # 用户模块路由
 * ├── admin.routes.tsx    # 管理员模块路由
 * └── product.routes.tsx  # 产品模块路由
 */

// 用户模块路由配置
export const userRoutes = [
  { path: "/user/profile", name: "个人资料", element: <div>Profile</div> },
  { path: "/user/settings", name: "设置", element: <div>Settings</div> },
  { path: "/user/orders", name: "订单", element: <div>Orders</div> },
];

// 管理员模块路由配置
export const adminRoutes = [
  { path: "/admin/dashboard", name: "仪表盘", element: <div>Dashboard</div> },
  { path: "/admin/users", name: "用户管理", element: <div>Users</div> },
  { path: "/admin/settings", name: "系统设置", element: <div>Settings</div> },
];

// 产品模块路由配置
export const productRoutes = [
  { path: "/products", name: "产品列表", element: <div>Products</div> },
  {
    path: "/products/:id",
    name: "产品详情",
    element: <div>Product Detail</div>,
  },
  { path: "/products/create", name: "创建产品", element: <div>Create</div> },
];

// 组合所有模块路由
const allModuleRoutes = [...userRoutes, ...adminRoutes, ...productRoutes];

export const ModularAppRouter = () => {
  return (
    <Routes>
      {allModuleRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};

// ============================================
// 方案 3: 嵌套路由 + Layout
// ============================================

/**
 * 嵌套路由配置
 *
 * 适用场景：
 * - 需要共享布局（Header、Sidebar、Footer）
 * - 多级路由嵌套
 *
 * 示例：
 * /dashboard
 * ├── /dashboard/overview
 * ├── /dashboard/analytics
 * └── /dashboard/reports
 */

// Layout 组件
const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
  <div>
    <nav>导航栏</nav>
    <main>{children}</main>
    <footer>页脚</footer>
  </div>
);

// 嵌套路由配置
export const nestedRouteConfigs = [
  {
    path: "/dashboard",
    name: "仪表盘",
    element: <DashboardLayout children={undefined} />,
    children: [
      { path: "overview", name: "概览", element: <div>Overview</div> },
      { path: "analytics", name: "分析", element: <div>Analytics</div> },
      { path: "reports", name: "报告", element: <div>Reports</div> },
    ],
  },
];

// ============================================
// 方案 4: 基于权限的路由
// ============================================

/**
 * 权限路由配置
 *
 * 适用场景：
 * - 需要登录/权限验证
 * - 不同角色看到不同页面
 */

interface AuthRouteConfig {
  path: string;
  name: string;
  element: React.ReactNode;
  requireAuth?: boolean; // 是否需要登录
  roles?: string[]; // 允许的角色
}

export const authRouteConfigs: AuthRouteConfig[] = [
  {
    path: "/",
    name: "首页",
    element: <div>Home</div>,
  },
  {
    path: "/login",
    name: "登录",
    element: <div>Login</div>,
  },
  {
    path: "/profile",
    name: "个人中心",
    element: <div>Profile</div>,
    requireAuth: true, // 需要登录
  },
  {
    path: "/admin",
    name: "管理后台",
    element: <div>Admin</div>,
    requireAuth: true,
    roles: ["admin"], // 只有 admin 角色可以访问
  },
];

// 路由守卫组件
const ProtectedRoute = ({
  children,
  requireAuth,
  roles,
}: {
  children: React.ReactNode;
  requireAuth?: boolean;
  roles?: string[];
}) => {
  // 模拟获取用户信息
  const user = { isLoggedIn: true, role: "admin" };

  // 需要登录但未登录
  if (requireAuth && !user.isLoggedIn) {
    return <div>请先登录</div>;
  }

  // 需要特定角色但用户角色不符
  if (roles && !roles.includes(user.role)) {
    return <div>无权限访问</div>;
  }

  return <>{children}</>;
};

export const AuthAppRouter = () => {
  return (
    <Routes>
      {authRouteConfigs.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <ProtectedRoute requireAuth={route.requireAuth} roles={route.roles}>
              {route.element}
            </ProtectedRoute>
          }
        />
      ))}
    </Routes>
  );
};

// ============================================
// 方案 5: 自动生成导航菜单
// ============================================

/**
 * 从路由配置自动生成导航菜单
 *
 * 优点：
 * - 路由和菜单保持同步
 * - 减少重复代码
 */

interface MenuRouteConfig {
  path: string;
  name: string;
  element: React.ReactNode;
  showInMenu?: boolean; // 是否在菜单中显示
  icon?: string; // 菜单图标
}

export const menuRouteConfigs: MenuRouteConfig[] = [
  {
    path: "/",
    name: "首页",
    element: <div>Home</div>,
    showInMenu: true,
    icon: "🏠",
  },
  {
    path: "/callback-demo",
    name: "useCallback 演示",
    element: <div>Demo</div>,
    showInMenu: true,
    icon: "🎯",
  },
  {
    path: "/hidden-page",
    name: "隐藏页面",
    element: <div>Hidden</div>,
    showInMenu: false, // 不在菜单中显示
  },
];

// 自动生成导航菜单
export const AutoGeneratedMenu = () => {
  const menuItems = menuRouteConfigs.filter((route) => route.showInMenu);

  return (
    <nav>
      {menuItems.map((item) => (
        <a key={item.path} href={item.path}>
          {item.icon} {item.name}
        </a>
      ))}
    </nav>
  );
};

// ============================================
// 总结：选择合适的方案
// ============================================

/**
 * 小型项目（< 20 个页面）：
 * - 使用方案 1：路由配置数组
 *
 * 中型项目（20-50 个页面）：
 * - 使用方案 1 + 懒加载
 * - 或使用方案 2：分模块管理
 *
 * 大型项目（> 50 个页面）：
 * - 使用方案 2：分模块管理
 * - 结合方案 3：嵌套路由
 * - 结合方案 4：权限控制
 * - 结合方案 5：自动生成菜单
 *
 * 性能优化重点：
 * - 使用懒加载（React.lazy + Suspense）
 * - 代码分割（webpack 自动处理）
 * - 路由预加载（鼠标悬停时预加载）
 */

/**
 * 实际使用建议：
 *
 * 1. 从简单开始，不要过度设计
 * 2. 根据项目规模选择合适的方案
 * 3. 保持路由配置的可读性和可维护性
 * 4. 及时重构，避免技术债务积累
 */
