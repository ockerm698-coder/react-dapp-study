// ============================================
// 示例 3：错误示例 - 忘记添加 jsdom 环境
// ============================================

// ❌ 这个文件需要 DOM API，但忘记添加 @jest-environment jsdom
// ❌ 测试会失败并报错：ReferenceError: document is not defined

// 💡 要修复这个问题，只需在文件第一行添加：
// /**
//  * @jest-environment jsdom
//  */

// 文件名中加入skip，避免被自动执行
describe('错误示例 - 缺少 jsdom 环境', () => {
  test('这个测试会失败', () => {
    // ❌ 尝试使用 document（但当前是 node 环境）
    const div = document.createElement('div');

    // 这行代码永远不会执行，因为上一行就会报错
    expect(div).toBeDefined();
  });

  test('这个也会失败', () => {
    // ❌ 尝试使用 window
    const url = window.location.href;
    expect(url).toBeDefined();
  });

  test('这个还会失败', () => {
    // ❌ 尝试使用 localStorage
    localStorage.setItem('key', 'value');
    expect(localStorage.getItem('key')).toBe('value');
  });
});

// 💥 运行这个测试会看到：
//
// FAIL  tests/examples/error-example.test.ts
//   错误示例 - 缺少 jsdom 环境
//     ✕ 这个测试会失败 (2 ms)
//
//   ● 错误示例 - 缺少 jsdom 环境 › 这个测试会失败
//
//     ReferenceError: document is not defined
//
//       9 |   test('这个测试会失败', () => {
//       10 |     // ❌ 尝试使用 document（但当前是 node 环境）
//     > 11 |     const div = document.createElement('div');
//          |                 ^
//       12 |
//
// ✅ 解决方法：在文件最顶部添加 docblock 注释
