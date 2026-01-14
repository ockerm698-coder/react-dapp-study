# Jest + SWC 完整执行流程

## 📦 已安装的依赖

```json
{
  "jest": "^30.2.0",           // Jest 测试框架核心
  "@types/jest": "^30.0.0",    // Jest 的 TypeScript 类型定义
  "@swc/jest": "^0.2.39"       // SWC 转换器（将 TS 转为 JS）
}
```

---

## 🔄 执行流程图解

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. 开始：执行测试命令                                             │
│    $ pnpm test                                                  │
│    或                                                            │
│    $ pnpm test calculator.test.ts                              │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 2. Jest 启动并读取配置                                            │
│    ✓ 读取 jest.config.js                                        │
│    ✓ 读取 package.json 中的配置（如果有）                         │
│    ✓ 合并配置项                                                  │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 3. Jest 查找测试文件                                              │
│    根据 testMatch 规则查找：                                      │
│    ✓ tests/**/*.test.ts                                         │
│    ✓ tests/**/*.test.tsx                                        │
│    ✓ __tests__/**/*.ts                                          │
│                                                                  │
│    找到：tests/unit/calculator.test.ts ✓                        │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 4. 处理测试文件（转换 TypeScript）                                 │
│                                                                  │
│    Jest 看到 calculator.test.ts 是 TypeScript 文件              │
│                  ↓                                               │
│    检查 transform 配置：                                          │
│    '^.+\\.(t|j)sx?$': '@swc/jest'                               │
│                  ↓                                               │
│    调用 @swc/jest 转换器                                          │
│                  ↓                                               │
│    @swc/jest 使用 SWC 编译器：                                    │
│    ┌────────────────────────────────┐                           │
│    │ calculator.test.ts (原始代码)  │                           │
│    │ ↓ SWC 编译                     │                           │
│    │ calculator.test.js (编译后)    │                           │
│    └────────────────────────────────┘                           │
│                  ↓                                               │
│    编译过程：                                                     │
│    • 移除类型注解 (: number, : string 等)                         │
│    • 转换 ES6+ 语法为 ES5/ES2022                                 │
│    • 处理 import/export                                          │
│    • 保留 Jest 的全局函数 (describe, test, expect)               │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 5. 处理依赖的源文件                                               │
│                                                                  │
│    测试文件中有：                                                 │
│    import { Calculator } from '../../src/utils/calculator'      │
│                  ↓                                               │
│    Jest 解析路径（使用 moduleNameMapper）:                        │
│    ../../src/utils/calculator.ts                                │
│                  ↓                                               │
│    @swc/jest 也会编译这个文件：                                   │
│    ┌────────────────────────────────┐                           │
│    │ calculator.ts (原始源代码)     │                           │
│    │ ↓ SWC 编译                     │                           │
│    │ calculator.js (编译后)         │                           │
│    └────────────────────────────────┘                           │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 6. 设置测试环境                                                   │
│                                                                  │
│    ✓ 创建测试环境 (testEnvironment: 'node')                      │
│    ✓ 注入全局变量：                                               │
│      - describe, test, it, expect                               │
│      - jest (mock 工具)                                          │
│      - beforeEach, afterEach, beforeAll, afterAll               │
│    ✓ 执行 setupFilesAfterEnv（如果配置了）                       │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 7. 执行测试套件 (describe 块)                                     │
│                                                                  │
│    describe('Calculator 类测试', () => {                        │
│      ↓                                                           │
│      执行 beforeAll() 钩子 (如果有)                              │
│      ↓                                                           │
│      遍历所有 test() 用例                                         │
│    })                                                            │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 8. 执行单个测试用例                                               │
│                                                                  │
│    对于每个 test():                                              │
│                                                                  │
│    ┌─ beforeEach() ──────────────┐                              │
│    │  - 创建 Calculator 实例      │                              │
│    │  - 设置测试数据               │                              │
│    └──────────────────────────────┘                              │
│                  ↓                                               │
│    ┌─ test('应该正确执行加法') ──┐                               │
│    │  const result =             │                               │
│    │    calculator.add(5, 3)     │                               │
│    │  expect(result).toBe(8)     │                               │
│    └──────────────────────────────┘                              │
│                  ↓                                               │
│    ┌─ afterEach() ─────────────┐                                │
│    │  - 清理测试环境            │                                │
│    │  - 重置 mock               │                                │
│    └─────────────────────────────┘                               │
│                  ↓                                               │
│    记录测试结果：✓ PASS                                          │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 9. 收集测试结果                                                   │
│                                                                  │
│    ✓ 统计通过/失败的测试数量                                      │
│    ✓ 收集覆盖率数据（如果开启 --coverage）                        │
│    ✓ 生成测试报告                                                │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│ 10. 输出测试结果到终端                                            │
│                                                                  │
│    PASS  tests/unit/calculator.test.ts                         │
│      Calculator 类测试                                           │
│        ✓ 应该正确执行加法运算 (3 ms)                             │
│        ✓ 应该正确执行减法运算 (1 ms)                             │
│        ✓ 除以0时应该抛出错误 (2 ms)                              │
│                                                                  │
│    Test Suites: 1 passed, 1 total                              │
│    Tests:       12 passed, 12 total                            │
│    Snapshots:   0 total                                         │
│    Time:        2.345 s                                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 SWC 转换示例

### 原始 TypeScript 代码：
```typescript
// calculator.test.ts
import { Calculator } from '../../src/utils/calculator';

describe('Calculator 类测试', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  test('应该正确执行加法运算', () => {
    const result: number = calculator.add(5, 3);
    expect(result).toBe(8);
  });
});
```

### SWC 编译后的 JavaScript：
```javascript
// calculator.test.js (内存中，不会实际生成文件)
const { Calculator } = require('../../src/utils/calculator');

describe('Calculator 类测试', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  test('应该正确执行加法运算', () => {
    const result = calculator.add(5, 3);
    expect(result).toBe(8);
  });
});
```

**转换做了什么：**
- ❌ 移除了类型注解 `: Calculator`, `: number`
- ✓ import 转换为 require（或保持 ESM，取决于配置）
- ✓ 保留了 describe, test, expect（Jest 全局函数）
- ✓ 保留了所有测试逻辑

---

## 📝 可用的测试命令

```bash
# 1. 运行所有测试（单次）
pnpm test

# 2. 运行特定测试文件
pnpm test calculator.test.ts

# 3. 监听模式（文件改动自动重跑）
pnpm test:watch

# 4. 生成覆盖率报告
pnpm test:coverage

# 5. 运行测试并显示详细信息
pnpm test -- --verbose

# 6. 只运行失败的测试
pnpm test -- --onlyFailures

# 7. 更新快照测试
pnpm test -- --updateSnapshot
```

---

## 🔍 关键配置说明

### jest.config.js 中的关键配置：

```javascript
{
  // 核心：告诉 Jest 如何转换 TypeScript
  transform: {
    '^.+\\.(t|j)sx?$': '@swc/jest'
  },

  // 告诉 Jest 去哪里找测试文件
  testMatch: [
    '**/tests/**/*.test.ts'
  ],

  // 支持 TypeScript 文件扩展名
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
}
```

---

## ⚡ 为什么选择 SWC 而不是 ts-jest？

| 特性 | @swc/jest | ts-jest |
|------|-----------|---------|
| **编译速度** | 🚀 非常快（Rust 编写） | 🐢 较慢（TypeScript 编译器） |
| **类型检查** | ❌ 不做类型检查 | ✓ 可选类型检查 |
| **配置复杂度** | ✓ 简单 | ✓ 简单 |
| **兼容性** | ✓ 完全兼容 | ✓ 完全兼容 |
| **适用场景** | 快速运行测试 | 需要编译时类型检查 |

**推荐做法：**
- 使用 `@swc/jest` 快速运行测试
- 使用 `tsc --noEmit` 进行类型检查（在 CI 中）

---

## 🎬 实际执行示例

运行测试：
```bash
$ pnpm test

 PASS  tests/unit/calculator.test.ts
  Calculator 类测试
    ✓ 应该正确执行加法运算 (3 ms)
    ✓ 应该正确执行减法运算 (1 ms)
    ✓ 应该正确执行乘法运算 - 使用不同的匹配器 (2 ms)
    ✓ 除以0时应该抛出错误 (1 ms)
    ✓ 正常除法运算 (1 ms)
  异步函数测试
    ✓ 应该成功获取用户数据 - async/await (102 ms)
    ✓ 应该成功获取用户数据 - Promise (101 ms)
    ✓ 用户ID为空时应该抛出错误 (1 ms)

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        2.345 s
Ran all test suites.
```

---

## 🐛 常见问题

### 1. 找不到模块错误
```
Cannot find module '@/components/Button'
```
**解决：** 在 jest.config.js 中配置 moduleNameMapper

### 2. 语法错误
```
SyntaxError: Unexpected token 'export'
```
**解决：** 确保 transform 配置正确，@swc/jest 已安装

### 3. 类型错误
```
找不到名称 "describe"
```
**解决：** 安装 @types/jest

---

## 📚 总结

执行 `pnpm test` 时的完整流程：

1. **Jest 启动** → 读取配置
2. **查找测试文件** → 根据 testMatch 规则
3. **转换 TypeScript** → 使用 @swc/jest
4. **设置环境** → 注入全局变量
5. **运行测试** → 执行 describe/test
6. **输出结果** → 显示在终端

整个过程中，TypeScript 文件会被 SWC 快速编译为 JavaScript，然后在 Node.js 环境中执行。
