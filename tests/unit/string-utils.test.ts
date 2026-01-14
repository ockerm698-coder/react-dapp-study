// ============================================
// 示例 1：纯工具函数测试（node 环境）
// ============================================

// ❌ 不需要添加 @jest-environment docblock
// ✅ 使用全局默认的 node 环境（快速、轻量）

import { formatAmount } from '../../src/utils/calculator';

describe('字符串工具函数测试 - node 环境', () => {
  test('应该格式化金额', () => {
    // ✅ 这些测试不需要 DOM，所以用 node 环境就够了
    expect(formatAmount(1234.56, 2)).toBe('1234.56');
    expect(formatAmount(100, 0)).toBe('100');
  });

  test('应该处理小数位数', () => {
    expect(formatAmount(3.14159, 2)).toBe('3.14');
    expect(formatAmount(3.14159, 4)).toBe('3.1416');
  });

  // ❌ 如果尝试使用 DOM API 会报错
  // test('这个会失败', () => {
  //   const div = document.createElement('div');  // ReferenceError: document is not defined
  // });
});

// ✅ 这个测试文件运行在 node 环境
// ✅ 没有 window, document, localStorage 等浏览器 API
// ✅ 启动快，内存占用小
// ✅ 适合测试纯逻辑、算法、数据处理等
