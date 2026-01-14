/**
 * @jest-environment jsdom
 */

// ⚠️ 重要：这个 docblock 注释必须：
// 1. 在文件最顶部（第一行）
// 2. 在所有 import 之前
// 3. 使用 /** */ 格式（不能用 // 单行注释）
// 4. 这样 Jest 就会用 jsdom 环境运行这个测试文件

// ============================================
// 示例 2：DOM 工具函数测试（jsdom 环境）
// ============================================

import {
  getElementPosition,
  setLocalStorage,
  getLocalStorage,
  isElementInViewport,
} from '../../src/utils/dom-helpers';

describe('DOM 工具函数测试 - jsdom 环境', () => {
  // 每个测试后清理 DOM 和 localStorage
  afterEach(() => {
    document.body.innerHTML = '';
    localStorage.clear();
  });

  describe('getElementPosition', () => {
    test('应该获取元素位置', () => {
      // ✅ 在 jsdom 环境中，可以使用 document
      const div = document.createElement('div');
      document.body.appendChild(div);

      const position = getElementPosition(div);

      // 验证返回的对象结构
      expect(position).toHaveProperty('x');
      expect(position).toHaveProperty('y');
      expect(typeof position.x).toBe('number');
      expect(typeof position.y).toBe('number');
    });
  });

  describe('localStorage 操作', () => {
    test('应该设置和获取 localStorage', () => {
      // ✅ jsdom 提供了 localStorage API
      const key = 'testKey';
      const value = 'testValue';

      setLocalStorage(key, value);
      const result = getLocalStorage(key);

      expect(result).toBe(value);
    });

    test('应该返回 null 当 key 不存在', () => {
      const result = getLocalStorage('nonexistent');
      expect(result).toBeNull();
    });

    test('应该覆盖已存在的值', () => {
      setLocalStorage('key', 'old');
      setLocalStorage('key', 'new');

      expect(getLocalStorage('key')).toBe('new');
    });

    test('应该处理 setLocalStorage 的异常', () => {
      // Mock console.error
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // Mock localStorage.setItem 抛出异常
      const mockError = new Error('Storage quota exceeded');
      jest.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
        throw mockError;
      });

      // 执行设置操作
      setLocalStorage('key', 'value');

      // 验证 console.error 被调用
      expect(consoleErrorSpy).toHaveBeenCalledWith('Failed to set localStorage:', mockError);

      // 清理
      consoleErrorSpy.mockRestore();
    });

    test('应该处理 getLocalStorage 的异常并返回 null', () => {
      // Mock console.error
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // Mock localStorage.getItem 抛出异常
      const mockError = new Error('Access denied');
      jest.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
        throw mockError;
      });

      // 执行获取操作
      const result = getLocalStorage('key');

      // 验证 console.error 被调用
      expect(consoleErrorSpy).toHaveBeenCalledWith('Failed to get localStorage:', mockError);

      // 验证返回 null
      expect(result).toBeNull();

      // 清理
      consoleErrorSpy.mockRestore();
    });
  });

  describe('isElementInViewport', () => {
    test('应该检测元素是否在视口内', () => {
      // ✅ jsdom 提供了 window 对象
      const div = document.createElement('div');
      document.body.appendChild(div);

      // 注意：jsdom 的 getBoundingClientRect 默认返回 0
      // 这里主要演示可以调用这些 API
      const isInViewport = isElementInViewport(div);

      expect(typeof isInViewport).toBe('boolean');
    });
  });

  describe('DOM 操作示例', () => {
    test('可以创建和操作 DOM 元素', () => {
      // ✅ 完整的 DOM API 都可以使用
      const div = document.createElement('div');
      div.className = 'test-div';
      div.textContent = 'Hello World';
      div.setAttribute('data-test', 'value');

      document.body.appendChild(div);

      // 验证 DOM 操作
      expect(document.querySelector('.test-div')).toBeTruthy();
      expect(div.textContent).toBe('Hello World');
      expect(div.getAttribute('data-test')).toBe('value');
    });

    test('可以监听 DOM 事件', () => {
      const button = document.createElement('button');
      const mockCallback = jest.fn();

      button.addEventListener('click', mockCallback);
      document.body.appendChild(button);

      // 触发点击事件
      button.click();

      expect(mockCallback).toHaveBeenCalledTimes(1);
    });
  });

  describe('Window API', () => {
    test('可以访问 window 对象', () => {
      // ✅ jsdom 提供了 window 对象
      expect(window).toBeDefined();
      expect(window.location).toBeDefined();
      expect(window.document).toBe(document);
    });

    test('可以使用 setTimeout', (done) => {
      // ✅ jsdom 提供了定时器 API
      let executed = false;

      setTimeout(() => {
        executed = true;
        expect(executed).toBe(true);
        done();
      }, 10);
    });
  });
});

// ✅ 这个测试文件运行在 jsdom 环境（因为顶部的 docblock）
// ✅ 有完整的浏览器 API：window, document, localStorage 等
// ✅ 可以测试 DOM 操作、事件、存储等
// ⚠️ 启动稍慢，内存占用稍大（但对于需要 DOM 的测试是必须的）

// 💡 对比：如果这个文件没有 @jest-environment jsdom 注释
// 所有使用 document, window, localStorage 的地方都会报错：
// ReferenceError: document is not defined
