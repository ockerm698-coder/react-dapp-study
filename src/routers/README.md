# 路由配置说明

## 📁 目录结构

```
src/
├── routers/
│   ├── index.tsx       # 路由配置文件
│   └── README.md       # 本文件
├── pages/
│   ├── index.tsx       # 页面组件统一导出
│   ├── Home.tsx        # 首页
│   ├── CallbackDemo.tsx # useCallback 演示页面
│   ├── WithCallback.tsx
│   └── WithoutCallback.tsx
└── index.tsx           # 应用入口文件
```

## 🚀 快速开始

### 添加新路由

1. **创建页面组件**（在 `src/pages/` 目录下）

```tsx
// src/pages/MyNewPage.tsx
export const MyNewPage = () => {
  return <div>My New Page</div>;
};
```

2. **在 pages/index.tsx 中导出**

```tsx
// src/pages/index.tsx
export { MyNewPage } from './MyNewPage';
```

3. **在路由配置中添加路由规则**

```tsx
// src/routers/index.tsx
import { MyNewPage } from '../pages';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/callback-demo" element={<CallbackDemo />} />

      {/* 添加新路由 */}
      <Route path="/my-new-page" element={<MyNewPage />} />
    </Routes>
  );
};

// 同时添加路由路径常量
export const ROUTES = {
  HOME: '/',
  CALLBACK_DEMO: '/callback-demo',
  MY_NEW_PAGE: '/my-new-page', // 新增
} as const;
```

4. **在组件中使用路由跳转**

```tsx
import { Link } from 'react-router-dom';
import { ROUTES } from '../routers';

// 使用 Link 组件
<Link to={ROUTES.MY_NEW_PAGE}>跳转到新页面</Link>

// 或使用 useNavigate Hook
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate(ROUTES.MY_NEW_PAGE);
```

## 📚 路由 API 说明

### ROUTES 常量

统一管理路由路径，避免硬编码。

```tsx
import { ROUTES } from '../routers';

// ✅ 推荐：使用路径常量
<Link to={ROUTES.CALLBACK_DEMO}>演示</Link>

// ❌ 不推荐：硬编码路径
<Link to="/callback-demo">演示</Link>
```

### AppRouter 组件

应用的根路由组件，包含所有路由配置。

```tsx
import { AppRouter } from './routers';

<BrowserRouter>
  <AppRouter />
</BrowserRouter>
```

## 🔧 常用路由功能

### 1. 路由参数

```tsx
// 定义带参数的路由
<Route path="/user/:id" element={<UserDetail />} />

// 在组件中获取参数
import { useParams } from 'react-router-dom';

const UserDetail = () => {
  const { id } = useParams();
  return <div>User ID: {id}</div>;
};
```

### 2. 查询参数

```tsx
// URL: /search?q=react&page=1

import { useSearchParams } from 'react-router-dom';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');      // 'react'
  const page = searchParams.get('page');    // '1'

  return <div>搜索: {query}, 页码: {page}</div>;
};
```

### 3. 编程式导航

```tsx
import { useNavigate } from 'react-router-dom';

const MyComponent = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    // 跳转到指定路径
    navigate('/callback-demo');

    // 带参数跳转
    navigate('/user/123');

    // 返回上一页
    navigate(-1);

    // 替换当前历史记录（不可返回）
    navigate('/home', { replace: true });
  };

  return <button onClick={handleClick}>跳转</button>;
};
```

### 4. 嵌套路由

```tsx
// 父路由
<Route path="/dashboard" element={<Dashboard />}>
  <Route path="overview" element={<Overview />} />
  <Route path="settings" element={<Settings />} />
</Route>

// Dashboard 组件中使用 Outlet
import { Outlet } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet /> {/* 子路由渲染位置 */}
    </div>
  );
};
```

### 5. 404 页面

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/callback-demo" element={<CallbackDemo />} />

  {/* 放在最后，匹配所有未定义的路由 */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

### 6. 路由守卫（需要认证）

```tsx
import { Navigate } from 'react-router-dom';

// 受保护的路由组件
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuth(); // 自定义认证 Hook

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// 使用
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
```

## 🎯 最佳实践

1. **统一管理路由路径**：使用 `ROUTES` 常量，避免硬编码
2. **页面组件统一导出**：通过 `pages/index.tsx` 统一导出所有页面
3. **路由配置集中管理**：所有路由配置放在 `routers/index.tsx`
4. **使用 TypeScript**：为路由配置添加类型定义
5. **懒加载**：对于大型页面，使用 `React.lazy` 和 `Suspense` 进行代码分割

```tsx
import { lazy, Suspense } from 'react';

// 懒加载页面组件
const CallbackDemo = lazy(() => import('../pages/CallbackDemo'));

// 使用 Suspense 包裹
<Route
  path="/callback-demo"
  element={
    <Suspense fallback={<div>加载中...</div>}>
      <CallbackDemo />
    </Suspense>
  }
/>
```

## 📖 相关文档

- [React Router 官方文档](https://reactrouter.com/)
- [React Router v6 迁移指南](https://reactrouter.com/en/main/upgrading/v5)
