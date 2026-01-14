# Jest 环境配置快速参考卡

## 🎯 Docblock 语法速查

### ✅ 正确的写法

```typescript
/**
 * @jest-environment jsdom
 */

import { test } from '@jest/globals';
// ... 测试代码
```

**关键点：**
- ✅ 必须在**第一行**
- ✅ 必须在所有 `import` **之前**
- ✅ 必须使用 `/**  */` 格式
- ✅ 区分大小写：`jsdom` 或 `node`

---

### ❌ 错误的写法

```typescript
// ❌ 错误 1：使用单行注释
// @jest-environment jsdom

// ❌ 错误 2：在 import 之后
import { test } from '@jest/globals';
/**
 * @jest-environment jsdom
 */

// ❌ 错误 3：拼写错误
/**
 * @jest-environment jsDom  // ❌ 应该是 jsdom
 */

// ❌ 错误 4：不在第一行
// 这里有一行注释

/**
 * @jest-environment jsdom
 */
```

---

## 📝 文件模板

### 模板 1：工具函数测试（node 环境）

```typescript
// 不需要添加任何 docblock

import { myFunction } from '../../src/utils';

describe('myFunction', () => {
  test('should work', () => {
    expect(myFunction()).toBe(true);
  });
});
```

---

### 模板 2：DOM 测试（jsdom 环境）

```typescript
/**
 * @jest-environment jsdom
 */

import { myDomFunction } from '../../src/utils';

describe('myDomFunction', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should work with DOM', () => {
    const div = document.createElement('div');
    document.body.appendChild(div);

    expect(div).toBeInTheDocument();
  });
});
```

---

### 模板 3：React 组件测试

```typescript
/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react';
import { MyComponent } from '../../src/components/MyComponent';

describe('MyComponent', () => {
  test('should render', () => {
    render(<MyComponent />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
```

---

## 🔍 环境对比表

| API | node 环境 | jsdom 环境 |
|-----|-----------|------------|
| `document` | ❌ undefined | ✅ 可用 |
| `window` | ❌ undefined | ✅ 可用 |
| `localStorage` | ❌ undefined | ✅ 可用 |
| `setTimeout` | ✅ 可用 | ✅ 可用 |
| `process` | ✅ 可用 | ✅ 可用 |
| `global` | ✅ 可用 | ✅ 可用 |
| `console` | ✅ 可用 | ✅ 可用 |

---

## ⚡ 性能对比

```
node 环境：
  启动时间：~100ms
  内存占用：~50MB

jsdom 环境：
  启动时间：~300ms
  内存占用：~150MB
```

**结论：** jsdom 慢 3 倍，占用内存多 3 倍

---

## 🎯 决策树

```
需要测试什么？
├─ 纯逻辑/算法/数据处理
│  └─ ✅ 不添加 docblock（使用 node 环境）
│
├─ React 组件
│  └─ ✅ 添加 @jest-environment jsdom
│
├─ DOM 操作
│  └─ ✅ 添加 @jest-environment jsdom
│
├─ localStorage/sessionStorage
│  └─ ✅ 添加 @jest-environment jsdom
│
└─ Node.js API（fs, path, crypto）
   └─ ✅ 不添加 docblock（使用 node 环境）
```

---

## 🐛 常见错误速查

### 错误 1: `ReferenceError: document is not defined`

**原因：** 在 node 环境中使用了 DOM API

**解决：** 在文件第一行添加：
```typescript
/**
 * @jest-environment jsdom
 */
```

---

### 错误 2: `ReferenceError: window is not defined`

**原因：** 同上

**解决：** 同上

---

### 错误 3: Docblock 不生效

**检查清单：**
- [ ] docblock 是否在第一行？
- [ ] docblock 是否在所有 import 之前？
- [ ] 使用的是 `/** */` 而不是 `//`？
- [ ] 拼写是否正确（`jsdom` 不是 `jsDom`）？

---

## 📦 需要安装的包

```bash
# 如果要使用 jsdom 环境
pnpm add -D jest-environment-jsdom
```

**jest.config.js 配置：**
```javascript
module.exports = {
  testEnvironment: 'node',  // 默认 node

  // 其他配置...
};
```

---

## 💡 最佳实践

### ✅ 推荐做法

```
tests/
├── unit/
│   ├── utils.test.ts              # node 环境（默认）
│   ├── helpers.test.ts            # node 环境（默认）
│   └── dom-utils.test.ts          # jsdom（显式添加 docblock）
│
└── components/
    ├── Button.test.tsx            # jsdom（显式添加 docblock）
    └── Input.test.tsx             # jsdom（显式添加 docblock）
```

**规律：**
- 纯逻辑 → 不添加 docblock
- 涉及 DOM → 添加 docblock

---

### ❌ 不推荐做法

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',  // ❌ 所有测试都用 jsdom（浪费）
};
```

**问题：**
- 所有测试都加载 jsdom（慢）
- 即使纯逻辑测试也用 jsdom（浪费）

---

## 🚀 运行命令

```bash
# 运行所有测试
pnpm test

# 运行特定文件
pnpm test dom-helpers.test.ts

# 查看详细输出
pnpm test -- --verbose

# 监听模式
pnpm test:watch
```

---

## 📚 示例文件位置

- ✅ `tests/unit/string-utils.test.ts` - node 环境示例
- ✅ `tests/unit/dom-helpers.test.ts` - jsdom 环境示例
- ❌ `tests/examples/error-example.test.ts` - 错误示例

---

## 🔗 相关文档

- **完整流程：** `tests/JEST_WORKFLOW.md`
- **环境指南：** `tests/ENVIRONMENT_GUIDE.md`
- **测试示例：** `tests/unit/calculator.test.ts`

---

## 📞 需要帮助？

**如果遇到问题，检查：**
1. ✅ 是否安装了 `jest-environment-jsdom`？
2. ✅ Docblock 是否在第一行？
3. ✅ 拼写是否正确？
4. ✅ 是否重启了 Jest？
