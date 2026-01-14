# TypeScript + Jest 配置问题解决指南

## 🐛 常见问题：找不到 describe、test、expect

### 错误信息
```
找不到名称 "describe"。是否需要安装测试运行器的类型定义?
请尝试使用 `npm i --save-dev @types/jest`
```

---

## ✅ 解决方案

### 1. 确保已安装类型定义

```bash
pnpm add -D @types/jest
```

---

### 2. 创建 tsconfig.json

**最小配置：**
```json
{
  "compilerOptions": {
    "types": ["jest", "node"]
  },
  "include": ["tests/**/*", "src/**/*"]
}
```

**完整配置：**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx",
    "strict": true,
    "types": ["jest", "node"],
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*", "tests/**/*"],
  "exclude": ["node_modules", "dist", "coverage"]
}
```

---

### 3. 重启 TypeScript 服务器

#### VSCode
```
Cmd/Ctrl + Shift + P
→ TypeScript: Restart TS Server
```

#### WebStorm
```
File → Invalidate Caches → Restart
```

---

## 🎯 核心配置解释

### types 字段

```json
"types": ["jest", "node"]
```

**作用：**
- `"jest"` → 加载 `@types/jest`，提供 Jest 全局类型
- `"node"` → 加载 `@types/node`，提供 Node.js 全局类型

**包含的全局类型：**
```typescript
// 来自 @types/jest
describe()
test()
it()
expect()
beforeEach()
afterEach()
beforeAll()
afterAll()
jest.fn()
jest.mock()

// 来自 @types/node
process
Buffer
__dirname
__filename
```

---

### include 字段

```json
"include": ["src/**/*", "tests/**/*"]
```

**作用：**
- 告诉 TypeScript 检查这些目录的文件
- **必须包含测试目录！**

---

## 🔍 问题诊断

### 检查 1: 确认 @types/jest 已安装

```bash
pnpm list @types/jest
```

**预期输出：**
```
@types/jest 30.0.0
```

---

### 检查 2: 确认 tsconfig.json 存在

```bash
cat tsconfig.json
```

**应该包含：**
```json
{
  "compilerOptions": {
    "types": ["jest"]
  }
}
```

---

### 检查 3: 确认文件被包含

```bash
# 检查 TypeScript 是否能找到测试文件
npx tsc --listFiles | grep calculator.test.ts
```

**如果没有输出：**
- 检查 `include` 字段
- 确保包含了 `tests/**/*`

---

## 🎨 两种使用方式对比

### 方式 1: 全局方式（推荐）

```typescript
// tests/unit/example.test.ts

// ❌ 不需要导入
describe('测试', () => {
  test('示例', () => {
    expect(1).toBe(1);
  });
});
```

**优点：**
- ✅ 代码简洁
- ✅ 符合 Jest 标准
- ✅ 绝大多数项目的做法

**要求：**
- ✅ tsconfig.json 中配置 `"types": ["jest"]`

---

### 方式 2: 显式导入方式

```typescript
// tests/unit/example.test.ts

import { describe, test, expect } from '@jest/globals';

describe('测试', () => {
  test('示例', () => {
    expect(1).toBe(1);
  });
});
```

**优点：**
- ✅ 明确来源
- ✅ 不依赖全局类型

**缺点：**
- ❌ 每个文件都要导入
- ❌ 代码冗余
- ❌ 需要安装 `@jest/globals`

---

## ⚙️ 高级配置

### 分离测试和源代码配置

**tsconfig.json（源代码）：**
```json
{
  "compilerOptions": {
    "types": []  // 不包含 jest
  },
  "include": ["src/**/*"],
  "exclude": ["tests"]
}
```

**tsconfig.test.json（测试）：**
```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": ["jest", "node"]
  },
  "include": ["tests/**/*"]
}
```

**package.json：**
```json
{
  "scripts": {
    "type-check": "tsc --noEmit",
    "type-check:test": "tsc --noEmit -p tsconfig.test.json"
  }
}
```

---

## 🐛 常见错误和解决方法

### 错误 1: 配置后还是找不到

**原因：** 没有重启 TypeScript 服务器

**解决：**
```
VSCode: Cmd+Shift+P → "TypeScript: Restart TS Server"
或者直接重启编辑器
```

---

### 错误 2: 只在某些文件中找不到

**原因：** 文件不在 `include` 范围内

**解决：**
```json
{
  "include": [
    "tests/**/*",  // 确保包含测试目录
    "src/**/*"
  ]
}
```

---

### 错误 3: 与其他类型定义冲突

**错误信息：**
```
Cannot find name 'describe' in ...
```

**原因：** 可能同时安装了 `@types/mocha` 或其他测试框架

**解决：**
```bash
# 卸载其他测试框架的类型
pnpm remove @types/mocha @types/jasmine

# 只保留 @types/jest
pnpm add -D @types/jest
```

---

### 错误 4: types 配置无效

**错误配置：**
```json
{
  "compilerOptions": {
    "types": ["jest"],
    "typeRoots": ["./typings"]  // ❌ 覆盖了默认路径
  }
}
```

**正确配置：**
```json
{
  "compilerOptions": {
    "types": ["jest"],
    "typeRoots": [
      "./node_modules/@types",  // ✅ 保留默认路径
      "./typings"
    ]
  }
}
```

---

## 📋 完整检查清单

配置 TypeScript + Jest 的完整步骤：

- [ ] 1. 安装 Jest
  ```bash
  pnpm add -D jest
  ```

- [ ] 2. 安装 TypeScript 类型定义
  ```bash
  pnpm add -D @types/jest
  ```

- [ ] 3. 创建 tsconfig.json
  ```json
  {
    "compilerOptions": {
      "types": ["jest", "node"]
    },
    "include": ["src/**/*", "tests/**/*"]
  }
  ```

- [ ] 4. 创建 jest.config.js
  ```javascript
  module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node'
  };
  ```

- [ ] 5. 重启 TypeScript 服务器

- [ ] 6. 运行测试验证
  ```bash
  pnpm test
  ```

---

## 🎯 验证配置是否成功

创建一个简单的测试文件：

```typescript
// tests/config-check.test.ts

describe('配置检查', () => {
  test('TypeScript 应该识别 Jest 全局函数', () => {
    // 如果这些函数有类型提示和自动补全，说明配置成功
    expect(typeof describe).toBe('function');
    expect(typeof test).toBe('function');
    expect(typeof expect).toBe('function');
  });

  test('beforeEach 应该被识别', () => {
    expect(typeof beforeEach).toBe('function');
  });

  test('jest 对象应该被识别', () => {
    const mockFn = jest.fn();
    expect(mockFn).toBeDefined();
  });
});
```

**运行测试：**
```bash
pnpm test config-check.test.ts
```

**如果通过，说明配置成功！** ✅

---

## 📚 相关资源

- **Jest 配置文档:** https://jestjs.io/docs/configuration
- **TypeScript 配置文档:** https://www.typescriptlang.org/tsconfig
- **@types/jest 仓库:** https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/jest
