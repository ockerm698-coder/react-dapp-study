// Jest 测试环境初始化文件
// 该文件在所有测试运行前执行，用于配置全局测试环境

// ============================================
// 1. 扩展 Jest 匹配器（可选）
// ============================================

// 如果使用 @testing-library/jest-dom，取消下面的注释
// import '@testing-library/jest-dom';

// ============================================
// 2. 全局 Mock 配置
// ============================================

// Mock window.matchMedia（用于测试响应式组件）
// 只在浏览器环境（jsdom）中设置
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // 已废弃 兼容旧代码
      removeListener: jest.fn(), // 已废弃 兼容旧代码
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
}

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as any;

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.sessionStorage = sessionStorageMock as any;

// ============================================
// 3. 环境变量配置
// ============================================

// 设置测试环境变量
process.env.NODE_ENV = 'test';

// ============================================
// 4. 全局测试钩子
// ============================================

// 每个测试前执行
beforeEach(() => {
  // 清除所有 mock 的调用记录
  jest.clearAllMocks();

  // 重置 localStorage
  localStorageMock.getItem.mockClear();
  localStorageMock.setItem.mockClear();
  localStorageMock.removeItem.mockClear();
  localStorageMock.clear.mockClear();

  // 重置 sessionStorage
  sessionStorageMock.getItem.mockClear();
  sessionStorageMock.setItem.mockClear();
  sessionStorageMock.removeItem.mockClear();
  sessionStorageMock.clear.mockClear();
});

// 所有测试结束后执行
afterAll(() => {
  // 清理资源
  jest.restoreAllMocks();
});

// ============================================
// 5. 全局错误处理
// ============================================

// 捕获未处理的 Promise 拒绝
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise Rejection:', reason);
});

// ============================================
// 6. 测试超时配置（可选）
// ============================================

// 如果需要延长特定测试的超时时间，可以在这里设置
// jest.setTimeout(30000); // 30 秒
