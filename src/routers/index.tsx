import { Routes, Route, type RouteObject } from "react-router-dom";
import { PageNotFound } from "@/components/common";
import { Home } from "@/pages";
import { MainLayout } from '@/layouts';
import { lazy } from 'react';

/**
 * 路由懒加载配置
 *
 * 优点：
 * - 减少初始加载时间，提升首屏性能
 * - 按需加载，只加载当前需要的页面代码
 * - 配合 Suspense 和 Loading 组件提供友好的加载体验
 *
 * 注意：
 * - lazy() 只能用于默认导出（default export）
 * - 如果组件是命名导出，需要使用 .then() 转换为默认导出
 * - Suspense 和 Loading 在 MainLayout 内部，加载状态会在布局框架内显示
 */

// 懒加载 useCallback 演示页组件（命名导出转换为默认导出）
const CallbackDemo = lazy(() =>
  import("@/pages/CallbackDemo").then(module => ({ default: module.CallbackDemo }))
);

/**
 * 路由配置接口
 *
 * 扩展 react-router-dom 的 RouteObject，添加项目特有的字段
 *
 * 优点：
 * - 保持与 react-router-dom 的完全兼容
 * - 可以使用 RouteObject 的所有功能（loader, action, errorElement 等）
 * - 添加项目特有的元数据（name, key, requireAuth）
 */
export interface RouteConfig extends Omit<RouteObject, 'children'> {
  /** 路由路径（实际的 URL 路径） - 必填 */
  path: string;
  /** 路由名称（用于导航菜单、面包屑等） */
  name: string;
  /** 路由 KEY（用于生成 ROUTES 常量，必须是大写字母和下划线） */
  key: string;
  /** 是否需要认证（可选） */
  requireAuth?: boolean;
  /** 子路由（可选） - 使用自定义类型以保持元数据 */
  children?: RouteConfig[];
}

/**
 * 静态路由配置（不可变）
 *
 * 优点：
 * - 保留字面量类型（用于生成精确的 ROUTES 常量）
 * - 类型安全（satisfies 提供编译时检查）
 * - 性能优化（as const 让 TypeScript 优化更好）且保留字面量类型
 *
 * 注意：
 * - 这个数组是只读的，不能在运行时修改
 * - 如果需要动态路由，使用下面的 dynamicRoutes
 */
export const staticRouteConfigs = [
  {
    path: "/",
    name: "首页",
    key: "HOME",
    element: <Home />,
  },
  {
    path: "/callback-demo",
    name: "useCallback 演示",
    key: "CALLBACK_DEMO",
    element: <CallbackDemo />,
  },
  // 添加新的静态路由示例：
  // {
  //   path: '/about',
  //   name: '关于我们',
  //   key: 'ABOUT',
  //   element: <About />,
  // },
] as const satisfies readonly RouteConfig[]; //（as const 让 TypeScript 优化更好）且保留字面量类型，satisfies readonly RouteConfig[]可以帮助进行类型检查，发现是否缺少字段等。
// 这就可以在typeof staticRouteConfigs[number]['key']中获取到准确的key值，而不是string类型。
/**
 * 动态路由配置（可变）
 *
 * 用途：
 * - 运行时动态添加路由
 * - 根据权限加载路由
 * - 插件系统注册路由
 *
 * 使用示例：
 * dynamicRoutes.push({
 *   path: '/dynamic',
 *   name: '动态页面',
 *   key: 'DYNAMIC',
 *   element: <Dynamic />
 * });
 */
export let dynamicRoutes: RouteConfig[] = [];

/**
 * 获取所有路由（静态 + 动态）
 *
 * 返回合并后的完整路由列表
 */
export const getAllRoutes = () => [...staticRouteConfigs, ...dynamicRoutes];

/**
 * 路由配置组件
 *
 * 作用：
 * - 根据路由配置数组动态生成路由
 * - 支持静态路由 + 动态路由
 * - 自动化路由管理，避免手动写大量 <Route> 标签
 * - 使用 MainLayout 包裹所有页面路由
 * - 提供 404 页面处理
 * - 支持路由懒加载（Suspense 在 MainLayout 内部）
 *
 * 路由结构：
 * - / (MainLayout - 内部包含 Suspense)
 *   - index (Home - 懒加载)
 *   - /callback-demo (CallbackDemo - 懒加载)
 *   - 其他动态路由...
 * - * (404 页面)
 *
 * 使用示例：
 * import { AppRouter } from './routers';
 *
 * function App() {
 *   return (
 *     <BrowserRouter>
 *       <AppRouter />
 *     </BrowserRouter>
 *   );
 * }
 */
export const AppRouter = () => {
  return (
    <Routes>
      {/* 使用 MainLayout 作为父路由，包含 Header、Sidebar、Footer */}
      <Route path="/" element={<MainLayout />}>
        {/* 动态生成子路由（包含静态 + 动态） */}
        {getAllRoutes().map((route) => {
          // 如果是首页（path 为 "/"），使用 index 而不是 path
          if (route.path === "/") {
            return <Route key="home" index element={route.element} />;
          }
          // 其他路由去掉开头的 "/"，因为已经在父路由中了
          const childPath = route.path.startsWith("/") ? route.path.slice(1) : route.path;
          return <Route key={route.path} path={childPath} element={route.element} />;
        })}
      </Route>

      {/* 404 页面 - 捕获所有未匹配的路由 */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

/**
 * 路由路径常量（从静态配置自动生成）
 *
 * 工作原理：
 * 1. 从 staticRouteConfigs 数组中提取每个路由的 key 和 path
 * 2. 使用 reduce 将它们组合成一个对象
 * 3. TypeScript 会自动推导出精确的字面量类型
 *
 * 优点：
 * - ✅ 真正的自动生成，无需手动维护
 * - ✅ 添加新路由时只需在 staticRouteConfigs 中添加
 * - ✅ 类型安全，TypeScript 会自动提示所有可用的路由
 * - ✅ 编译时检查，使用不存在的路由会报错
 *
 * 注意：
 * - 只包含静态路由（staticRouteConfigs）
 * - 动态路由（dynamicRoutes）需要手动处理路径
 *
 * 使用示例：
 * import { ROUTES } from './routers';
 *
 * // 在 Link 组件中使用
 * <Link to={ROUTES.HOME}>首页</Link>
 * <Link to={ROUTES.CALLBACK_DEMO}>查看演示</Link>
 *
 * // 在编程式导航中使用
 * navigate(ROUTES.HOME);
 */
export const ROUTES = staticRouteConfigs.reduce(
  (acc, route) => {
    acc[route.key] = route.path;
    return acc;
  },
  {} as Record<string, string>,
) as {
    [K in (typeof staticRouteConfigs)[number]["key"]]: string;
  };

/**
 * 根据 key 获取路径（支持动态路由）
 *
 * 工作原理：
 * - 优先从静态路由（ROUTES）中查找
 * - 如果没找到，再从动态路由中查找
 * - 如果都没找到，返回 undefined
 *
 * 使用场景：
 * - 当你不确定路由是静态还是动态时
 * - 需要统一的路径获取方式
 *
 * 使用示例：
 * // 静态路由
 * const homePath = getRoutePath('HOME');  // '/'
 *
 * // 动态路由
 * dynamicRoutes.push({ key: 'ADMIN', path: '/admin', ... });
 * const adminPath = getRoutePath('ADMIN');  // '/admin'
 *
 * // 不存在的路由
 * const notExist = getRoutePath('NOT_EXIST');  // undefined
 */
export const getRoutePath = (key: string): string | undefined => {
  // 1. 先从静态路由（ROUTES）中查找
  if (key in ROUTES) {
    return ROUTES[key as keyof typeof ROUTES];
  }

  // 2. 再从动态路由中查找
  const dynamicRoute = dynamicRoutes.find((route) => route.key === key);
  return dynamicRoute?.path;
};

/**
 * 获取所有路由路径映射（包含动态路由）
 *
 * 返回一个包含所有路由 key -> path 的对象
 * 注意：这是运行时生成的，不是编译时常量
 *
 * 使用示例：
 * const allPaths = getAllRoutePaths();
 * // { HOME: '/', CALLBACK_DEMO: '/callback-demo', ADMIN: '/admin' }
 */
export const getAllRoutePaths = (): Record<string, string> => {
  const dynamicPaths = dynamicRoutes.reduce(
    (acc, route) => {
      acc[route.key] = route.path;
      return acc;
    },
    {} as Record<string, string>,
  );

  return {
    ...ROUTES,
    ...dynamicPaths,
  };
};
