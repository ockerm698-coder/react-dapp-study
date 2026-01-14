/**
 * useImmer - 基于 immer 的增强版 useState Hook
 *
 * 核心功能：
 * - 提供类似 useState 的 API
 * - 使用 immer 实现不可变更新（immutable update）
 * - 允许直接"修改"状态，immer 会自动创建新对象
 *
 * 优点：
 * - 代码更简洁，不需要手动展开对象/数组
 * - 避免常见的状态更新错误
 * - 性能优化（immer 内部使用结构共享）
 * - 方便替换基本的 useState，减少无意义的渲染
 */

import { useCallback, useState } from "react";
import { Draft, freeze, produce } from "immer";
import { isEqual } from "lodash-es"; // 使用 lodash 的 isEqual 进行深比较

/**
 * DraftFunction 类型定义
 *
 * 描述：接收 draft（草稿）对象，直接修改它的函数类型
 *
 * 参数：
 * - draft: Draft<T> - immer 提供的草稿对象，可以直接修改
 *
 * 返回值：void - 不需要返回值，直接修改 draft 即可
 *
 * 示例：
 * const updateUser: DraftFunction<User> = (draft) => {
 *   draft.name = 'Alice';  // 直接修改，不需要返回
 *   draft.age = 25;
 * };
 */
export type ImmerUpdater<S> = (updater: S | DraftFunction<S>) => void;
export type DraftFunction<S> = (draft: Draft<S>) => void;

/**
 * useImmer 函数重载声明（TypeScript 函数重载）
 *
 * 作用：提供更好的类型推导
 *
 * 参数：
 * - initialVal: S | (() => S) - 初始值或返回初始值的函数（惰性初始化）
 *
 * 返回值：空数组（这是占位声明，实际实现在下面）
 *
 * 注意：这是 TypeScript 的函数重载语法，用于类型检查
 */
export function useImmer<S = unknown>(
  initialVal: S | (() => S),
): [S, ImmerUpdater<S>];

/**
 * useImmer 的实际实现
 *
 * @template T - 状态的类型（泛型）
 * @param initialVal - 初始状态值
 * @returns [当前状态, 更新状态的函数] - 类似 useState 的返回值
 */
export function useImmer<T>(initialVal: T) {
  // =====================================================
  // 1. 使用 useState 存储实际的状态
  // =====================================================
  // val: 当前状态值
  // updateVal: 更新状态的函数（来自 useState）
  const [val, updateVal] = useState(
    // 使用 immer 的 freeze 函数冻结初始值，防止外部修改
    // freeze 的第二个参数 true 表示深度冻结
    freeze(typeof initialVal === "function" ? initialVal() : initialVal, true),
  );

  // =====================================================
  // 2. 返回 [状态, 更新函数] 元组
  // =====================================================
  return [
    val, // 当前状态值

    // =====================================================
    // 3. 使用 useCallback 缓存更新函数
    // =====================================================
    // 为什么用 useCallback？
    // - 避免每次渲染都创建新函数
    // - 保持函数引用稳定，优化性能
    useCallback(
      // =====================================================
      // 4. 更新函数的实现
      // =====================================================
      // 参数 updater 可以是两种类型：
      // - T: 直接传入新的状态值
      // - DraftFunction<T>: 传入一个函数，接收 draft 对象
      (updater: T | DraftFunction<T>) => {
        // =====================================================
        // 5. 判断 updater 的类型
        // =====================================================
        if (typeof updater === "function") {
          // -----------------------------------------------
          // 情况 1：updater 是函数
          // -----------------------------------------------
          // 使用 immer 的 produce 函数
          // produce 的作用：
          // 1. 创建一个 draft（草稿）对象
          // 2. 将 draft 传给 updater 函数
          // 3. updater 直接修改 draft
          // 4. produce 自动创建新的不可变对象
          updateVal(produce(updater as DraftFunction<T>));
        } else {
          // -----------------------------------------------
          // 情况 2：updater 是新的状态值
          // -----------------------------------------------
          // 直接使用新值更新状态（类似普通的 setState）
          // 但这里增加了一个 isEqual 比较，避免不必要的更新
          if (!isEqual(updater, val)) {
            updateVal(updater);
          }
        }
      },
      [], // 空依赖数组，函数永远不会重新创建
    ),
  ];
}
