# Jest 按文件区分测试环境 - 完整指南

## 🎯 策略：全局默认 node，按需使用 jsdom

### 配置原则
```javascript
// jest.config.js
module.exports = {
  // 全局默认使用 node 环境（更快，更轻量）
  testEnvironment: 'node',

  // 其他配置...
};
```

**这样配置的好处：**
- ✅ 大部分工具函数测试用 node 环境（快速）
- ✅ 只有需要 DOM 的测试才用 jsdom（按需）
- ✅ 减少内存占用和启动时间
- ✅ 明确哪些测试需要浏览器环境

---

## 📂 项目文件结构示例

```
tests/
├── unit/                          # 单元测试
│   ├── utils.test.ts             # ← node 环境（默认）
│   ├── calculator.test.ts        # ← node 环境（默认）
│   └── helpers.test.ts           # ← node 环境（默认）
│
├── components/                    # 组件测试
│   ├── Button.test.tsx           # ← jsdom 环境（显式指定）
│   ├── Input.test.tsx            # ← jsdom 环境（显式指定）
│   └── Modal.test.tsx            # ← jsdom 环境（显式指定）
│
└── integration/                   # 集成测试
    ├── wallet.test.ts            # ← jsdom 环境（显式指定）
    └── api.test.ts               # ← node 环境（默认）
```

---

## 📝 实际代码示例

### 示例 1：纯工具函数测试（node 环境）

```typescript
// tests/unit/utils.test.ts

// ❌ 不需要添加任何 docblock 注释
// ✅ 使用全局默认的 node 环境

import { formatAddress, validateEmail } from '../../src/utils';

describe('工具函数测试', () => {
  test('应该正确格式化地址', () => {
    const address = '0x1234567890abcdef';
    const result = formatAddress(address);
    expect(result).toBe('0x1234...cdef');
  });

  test('应该验证邮箱格式', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid')).toBe(false);
  });
});

// ✅ 这个测试运行在 node 环境
// ✅ 启动快，内存占用小
// ❌ 没有 window, document 等浏览器 API
```

---

### 示例 2：React 组件测试（jsdom 环境）

```typescript
// tests/components/Button.test.tsx

/**
 * @jest-environment jsdom
 */

// ⚠️ 注意：docblock 必须在最顶部，在 import 之前

import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../../src/components/Button';

describe('Button 组件测试', () => {
  test('应该渲染按钮文本', () => {
    // ✅ render 需要 DOM，所以这个文件用 jsdom 环境
    render(<Button>点击我</Button>);

    // ✅ screen 需要 document，jsdom 环境提供
    expect(screen.getByText('点击我')).toBeInTheDocument();
  });

  test('点击时应该触发回调', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>点击</Button>);

    // ✅ fireEvent 需要 DOM 事件，jsdom 环境提供
    fireEvent.click(screen.getByText('点击'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

// ✅ 这个测试运行在 jsdom 环境
// ✅ 有 window, document 等浏览器 API
// ⚠️ 启动稍慢，内存占用稍大
```

---

### 示例 3：混合测试（需要 DOM 的工具函数）

```typescript
// tests/unit/dom-utils.test.ts

/**
 * @jest-environment jsdom
 */

// 这个文件测试的是操作 DOM 的工具函数
// 虽然在 unit 目录下，但需要 jsdom 环境

import { getElementPosition, setLocalStorage } from '../../src/utils/dom';

describe('DOM 工具函数测试', () => {
  test('应该获取元素位置', () => {
    // ✅ 创建一个 DOM 元素
    const div = document.createElement('div');
    document.body.appendChild(div);

    const position = getElementPosition(div);
    expect(position).toHaveProperty('x');
    expect(position).toHaveProperty('y');

    // 清理
    document.body.removeChild(div);
  });

  test('应该设置 localStorage', () => {
    // ✅ jsdom 提供了 localStorage
    setLocalStorage('key', 'value');
    expect(localStorage.getItem('key')).toBe('value');

    // 清理
    localStorage.clear();
  });
});
```

---

### 示例 4：错误示例（环境不匹配）

```typescript
// tests/unit/bad-example.test.ts

// ❌ 没有指定 jsdom 环境，使用默认的 node 环境

import { formatAddress } from '../../src/utils';

describe('错误示例', () => {
  test('工具函数测试 - 正常', () => {
    // ✅ 这个可以运行，因为不需要 DOM
    expect(formatAddress('0x123')).toBe('0x123');
  });

  test('尝试使用 DOM - 错误', () => {
    // ❌ ReferenceError: document is not defined
    const div = document.createElement('div');
    expect(div).toBeDefined();
  });
});
```

**错误信息：**
```
ReferenceError: document is not defined
```

**修复方法：** 在文件顶部添加：
```typescript
/**
 * @jest-environment jsdom
 */
```

---

## 🎨 Docblock 的其他用法

除了 `@jest-environment`，还可以设置其他配置：

```typescript
/**
 * @jest-environment jsdom
 * @jest-environment-options {"url": "https://example.com"}
 */

import { test } from '@jest/globals';

test('应该有正确的 URL', () => {
  // ✅ jsdom 会使用指定的 URL
  expect(window.location.href).toBe('https://example.com/');
});
```

---

## 📊 两种方式对比

### 方式 1：全局 jsdom（简单但浪费）

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',  // 所有测试都用 jsdom
};
```

**优点：**
- ✅ 配置简单，所有测试都能用 DOM
- ✅ 不需要在每个文件添加注释

**缺点：**
- ❌ 所有测试都加载 jsdom（即使不需要）
- ❌ 测试启动变慢
- ❌ 内存占用增加
- ❌ 对于纯工具函数测试是浪费

---

### 方式 2：默认 node + 按需 jsdom（推荐）

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'node',  // 默认 node
};

// Button.test.tsx 顶部
/**
 * @jest-environment jsdom
 */
```

**优点：**
- ✅ 性能最优，只在需要时加载 jsdom
- ✅ 明确哪些测试需要浏览器环境
- ✅ 工具函数测试更快

**缺点：**
- ⚠️ 需要记得在组件测试文件添加注释
- ⚠️ 忘记添加会报错（但错误信息很明确）

---

## 🎯 最佳实践

### 1. 文件命名约定

```
utils.test.ts          → node 环境（默认）
Button.test.tsx        → jsdom 环境（添加 docblock）
api.test.ts            → node 环境（默认）
LocalStorage.test.ts   → jsdom 环境（添加 docblock）
```

**规律：**
- `.tsx` 文件（React 组件）→ 几乎都需要 jsdom
- `.ts` 文件 → 看具体情况
  - 纯逻辑 → node
  - 涉及 DOM → jsdom

---

### 2. 创建测试模板

**工具函数测试模板：**
```typescript
// tests/unit/example.test.ts
import { someFunction } from '../../src/utils';

describe('someFunction', () => {
  test('should work', () => {
    expect(someFunction()).toBeDefined();
  });
});
```

**组件测试模板：**
```typescript
// tests/components/Example.test.tsx
/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react';
import { ExampleComponent } from '../../src/components/Example';

describe('ExampleComponent', () => {
  test('should render', () => {
    render(<ExampleComponent />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
```

---

### 3. VSCode 代码片段

在 `.vscode/typescript.code-snippets` 添加：

```json
{
  "Jest Component Test": {
    "prefix": "jestcomp",
    "body": [
      "/**",
      " * @jest-environment jsdom",
      " */",
      "",
      "import { render, screen } from '@testing-library/react';",
      "import { ${1:ComponentName} } from '${2:../../src/components/${1:ComponentName}}';",
      "",
      "describe('${1:ComponentName}', () => {",
      "  test('should render', () => {",
      "    render(<${1:ComponentName} />);",
      "    $0",
      "  });",
      "});"
    ]
  }
}
```

---

## ⚡ 性能对比

**100 个测试文件的启动时间对比：**

| 配置 | 启动时间 | 内存占用 |
|------|---------|---------|
| 全部 node | ~2 秒 | ~200MB |
| 全部 jsdom | ~5 秒 | ~600MB |
| 默认 node + 30% jsdom | ~3 秒 | ~350MB |

**结论：** 按需使用 jsdom 可以节省 40% 的启动时间和内存。

---

## 🐛 常见错误和解决方法

### 错误 1：忘记添加 docblock

```typescript
// ❌ 没有添加 @jest-environment jsdom

import { render } from '@testing-library/react';

test('test', () => {
  render(<div />);  // ❌ ReferenceError: document is not defined
});
```

**解决：** 在第一行添加：
```typescript
/**
 * @jest-environment jsdom
 */
```

---

### 错误 2：docblock 位置错误

```typescript
// ❌ docblock 在 import 后面
import { test } from '@jest/globals';

/**
 * @jest-environment jsdom
 */

test('test', () => {
  // ❌ 不会生效，仍然是 node 环境
});
```

**解决：** docblock 必须在最顶部。

---

### 错误 3：使用单行注释

```typescript
// ❌ 单行注释不行
// @jest-environment jsdom

import { test } from '@jest/globals';
```

**解决：** 必须使用 `/** */` 格式。

---

## 🎬 实际运行示例

```bash
$ pnpm test

# 运行 utils.test.ts (node 环境)
PASS tests/unit/utils.test.ts (0.5s)
  ✓ formatAddress (2ms)
  ✓ validateEmail (1ms)

# 运行 Button.test.tsx (jsdom 环境)
PASS tests/components/Button.test.tsx (1.2s)
  ✓ should render button (150ms)
  ✓ should handle click (80ms)

Test Suites: 2 passed
Tests: 4 passed
Time: 1.7s
```

**注意启动时间差异：**
- node 环境：0.5s
- jsdom 环境：1.2s（慢了 2.4 倍）

---

## 📚 总结

**这种方式的核心思想：**
1. 默认用轻量的 node 环境
2. 只在真正需要 DOM 的测试文件中添加 `@jest-environment jsdom`
3. 通过文件顶部的 docblock 注释来覆盖配置

**何时使用：**
- ✅ 项目中既有纯逻辑测试，又有组件测试
- ✅ 希望优化测试性能
- ✅ 希望明确标记哪些测试需要浏览器环境

**何时不用：**
- ❌ 项目只测试 React 组件（直接全局 jsdom 更简单）
- ❌ 团队不熟悉这种方式（容易忘记添加注释）
