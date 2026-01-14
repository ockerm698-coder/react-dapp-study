/**
 * Pages 统一导出文件
 *
 * 作用：
 * - 集中管理所有页面组件的导出
 * - 简化导入语句，提高代码可读性
 *
 * 使用示例：
 * import { Home, CallbackDemo } from '../pages';
 *
 * 而不是：
 * import { Home } from '../pages/Home';
 * import { CallbackDemo } from '../pages/CallbackDemo';
 */

// 导出首页组件
export { Home } from "./Home";

// 导出 useCallback 演示页面
export { CallbackDemo } from "./CallbackDemo";

// 导出子组件（如果需要在其他地方使用）
export { WithCallback } from "./WithCallback";
export { WithoutCallback } from "./WithoutCallback";

/**
 * 添加新页面组件时，在这里导出：
 * export { YourNewPage } from './YourNewPage';
 */
