// Jest 配置文件
module.exports = {
  // ============================================
  // 1. 测试环境配置
  // ============================================

  // 指定测试运行环境（node 或 jsdom）
  // node: 用于测试 Node.js 代码、工具函数等
  // jsdom: 用于测试浏览器环境、React 组件等（需要安装 jest-environment-jsdom）
  testEnvironment: 'node',

  // ============================================
  // 2. 文件匹配规则
  // ============================================

  // 指定测试文件的位置和命名规则
  // Jest 会查找这些模式的文件并执行测试
  testMatch: [
    '<rootDir>/tests/**/*.test.ts',      // tests 目录下的 .test.ts 文件
    '<rootDir>/tests/**/*.test.tsx',     // tests 目录下的 .test.tsx 文件
    '<rootDir>/__tests__/**/*.ts',       // __tests__ 目录下的 .ts 文件
    '<rootDir>/__tests__/**/*.tsx',      // __tests__ 目录下的 .tsx 文件
  ],

  // 忽略特定路径的测试文件
  testPathIgnorePatterns: [
    '/node_modules/',  // 默认忽略 node_modules
    '\\.skip\\.test\\.(ts|tsx)$',  // 忽略 .skip.test.ts 和 .skip.test.tsx 文件
  ],

  // ============================================
  // 3. TypeScript 转换配置（核心）
  // ============================================

  // transform: 告诉 Jest 如何处理不同类型的文件
  // 这是让 Jest 能运行 TypeScript 的关键配置
  transform: {
    // 匹配所有 .ts 和 .tsx 文件
    '^.+\\.(t|j)sx?$': ['@swc/jest', {
      // SWC 的配置选项（会与 .swcrc 合并）
      jsc: {
        parser: {
          syntax: 'typescript',      // 解析 TypeScript 语法
          tsx: true,                 // 支持 TSX（React）
          decorators: false,         // 是否启用装饰器
        },
        transform: {
          react: {
            runtime: 'automatic',    // React 17+ 自动导入 JSX
          },
        },
        target: 'es2022',            // 编译目标（影响输出代码）
      },
    }],
  },

  // ============================================
  // 4. 模块解析配置
  // ============================================

  // 自动识别这些文件扩展名（导入时可以省略扩展名）
  moduleFileExtensions: [
    'ts',      // TypeScript 文件
    'tsx',     // TypeScript + JSX 文件
    'js',      // JavaScript 文件
    'jsx',     // JavaScript + JSX 文件
    'json',    // JSON 文件
  ],

  // 模块路径别名（对应 tsconfig.json 的 paths）
  moduleNameMapper: {
    // 例如：将 @/components/Button 映射到 src/components/Button
    '^@/(.*)$': '<rootDir>/src/$1',

    // 处理 CSS/样式文件（在测试中 mock 掉）
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',

    // 处理静态资源文件（图片、字体等）
    '\\.(jpg|jpeg|png|gif|svg|webp)$': '<rootDir>/tests/__mocks__/fileMock.js',
  },

  // 设置根目录
  rootDir: '.',

  // ============================================
  // 5. 覆盖率配置
  // ============================================

  // 收集测试覆盖率
  collectCoverage: false,  // 默认关闭，运行 jest --coverage 时开启

  // 覆盖率阈值设置
  coverageThreshold: {
    global: { // 全局覆盖率要求
      branches: 60, // 分支覆盖率最低 60%(if/switch/三元运算等)
      functions: 70,// 函数覆盖率最低 70%
      lines: 70,    // 行覆盖率最低 70%
      statements: 70// 语句覆盖率最低 70% 
    },
    './src/components/': { // 针对 src/components 目录单独设置更高的覆盖率要求
      branches: 70, // 分支覆盖率 70%
      functions: 75,// 函数覆盖率 75%
      lines: 75,    // 行覆盖率 75%
      statements: 75// 语句覆盖率 75%
    }
  },

  // 指定需要收集覆盖率的文件
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',           // 包含：src 目录下所有 TS/TSX 文件
    '!src/**/*.d.ts',              // 排除：类型声明文件
    '!src/index.tsx',              // 排除：入口文件
    '!src/**/*.stories.tsx',       // 排除：Storybook 故事文件
  ],

  // 覆盖率报告输出目录
  coverageDirectory: 'coverage',

  // 覆盖率报告格式
  coverageReporters: [
    'text',        // 终端文本输出
    'lcov',        // lcov 格式（可以被其他工具读取）
    'html',        // HTML 报告（在浏览器中查看）
  ],

  // ============================================
  // 6. 测试报告生成器
  // ============================================

  // 配置 jest-stare 生成美观的 HTML 测试报告
  reporters: [
    'default',     // 保留默认的终端输出
    [
      'jest-stare',
      {
        resultDir: 'test-results',                    // 报告输出目录
        reportTitle: 'React DApp Study - Test Report', // 报告标题
        reportHeadline: 'Jest Test Results',          // 报告标题栏
        reportSummary: true,                          // 显示测试摘要
        coverageLink: '../coverage/lcov-report/index.html', // 链接到覆盖率报告
        jestStareConfigJson: 'jest-stare.json',       // 配置文件
        jestGlobalConfigJson: 'globalStuff.json',     // 全局配置
      },
    ],
  ],

  // ============================================
  // 7. 其他配置
  // ============================================

  // 每次测试前自动清除 mock 调用历史
  clearMocks: true,

  // 详细输出测试结果
  verbose: true,

  // 测试超时时间（毫秒）
  testTimeout: 10000,

  // 在测试前运行的设置文件
  setupFilesAfterEnv: ['<rootDir>/tests/setupTests.ts'],
};
