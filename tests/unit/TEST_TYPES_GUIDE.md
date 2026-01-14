# 测试类型与环境的关系 - 完整指南

## 🎯 核心概念澄清

### ❌ 常见误解

```
jsdom    = E2E 测试     ← 错误！
node     = 单元测试      ← 不准确！
真实浏览器 = 集成测试    ← 错误！
```

### ✅ 正确理解

```
测试环境（在哪里运行）:
├─ node 环境        → Node.js 运行时
├─ jsdom 环境       → Node.js + DOM 模拟器
└─ 真实浏览器环境    → Chrome/Firefox/Safari

测试类型（测什么）:
├─ 单元测试 (Unit)
├─ 集成测试 (Integration)
└─ E2E 测试 (End-to-End)
```

**它们是两个不同的维度！**

---

## 📊 测试环境对比

### 1. Node 环境

```javascript
// jest.config.js
testEnvironment: 'node'
```

**特点：**
- ✅ 纯 Node.js 运行时
- ✅ 最快、最轻量
- ❌ 没有浏览器 API (window, document)

**适用场景：**
- ✅ 纯逻辑函数的单元测试
- ✅ Node.js 后端代码测试
- ✅ 工具函数测试
- ✅ 数据处理、算法测试

**示例：**
```typescript
// ✅ node 环境适合这种测试
test('计算总价', () => {
  expect(calculateTotal([10, 20, 30])).toBe(60);
});
```

---

### 2. jsdom 环境

```javascript
// jest.config.js
testEnvironment: 'jsdom'

// 或在测试文件中
/**
 * @jest-environment jsdom
 */
```

**特点：**
- ✅ Node.js + DOM 模拟
- ✅ 有浏览器 API (document, window, localStorage)
- ⚠️ 但**不是真实浏览器**
- ⚠️ 不支持布局、渲染、某些高级 API

**适用场景：**
- ✅ React/Vue 组件的单元测试
- ✅ DOM 操作的单元测试
- ✅ 使用 localStorage 的单元测试
- ❌ **不适合** E2E 测试

**示例：**
```typescript
/**
 * @jest-environment jsdom
 */

// ✅ jsdom 环境适合这种测试（组件单元测试）
test('按钮应该渲染', () => {
  render(<Button>点击</Button>);
  expect(screen.getByText('点击')).toBeInTheDocument();
});
```

---

### 3. 真实浏览器环境

**工具：**
- Playwright
- Cypress
- Puppeteer
- Selenium

**特点：**
- ✅ 真实的浏览器 (Chrome, Firefox, Safari)
- ✅ 完整的渲染引擎
- ✅ 真实的用户交互
- ✅ 真实的网络请求
- ❌ 慢（需要启动浏览器）
- ❌ 资源消耗大

**适用场景：**
- ✅ E2E 测试（端到端测试）
- ✅ 跨浏览器兼容性测试
- ✅ 视觉回归测试
- ✅ 性能测试

**示例：**
```typescript
// 使用 Playwright 的 E2E 测试
test('用户登录流程', async ({ page }) => {
  await page.goto('https://example.com');
  await page.click('text=登录');
  await page.fill('input[name=username]', 'user');
  await page.fill('input[name=password]', 'pass');
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/dashboard');
});
```

---

## 🏗️ 测试金字塔

```
        /\
       /  \        E2E 测试
      /    \       (真实浏览器)
     /------\      少量、慢、贵
    /        \
   /          \    集成测试
  /            \   (jsdom 或真实浏览器)
 /--------------\  适量、中速
/                \
/   单元测试      \ 单元测试
|  (node/jsdom)  | 大量、快、便宜
\----------------/
```

**原则：**
- 70% 单元测试 (node/jsdom)
- 20% 集成测试 (jsdom/真实浏览器)
- 10% E2E 测试 (真实浏览器)

---

## 📝 测试类型详解

### 1. 单元测试 (Unit Test)

**定义：** 测试**单个函数或组件**，隔离其依赖

**环境选择：**
```typescript
// 纯逻辑 → node 环境
test('formatAddress', () => {
  expect(formatAddress('0x123')).toBe('0x123');
});

// React 组件 → jsdom 环境
/**
 * @jest-environment jsdom
 */
test('Button 组件', () => {
  render(<Button />);
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

**特点：**
- ✅ 快速（毫秒级）
- ✅ 隔离（mock 所有依赖）
- ✅ 大量编写

---

### 2. 集成测试 (Integration Test)

**定义：** 测试**多个模块协作**，真实依赖或部分 mock

**环境选择：**
```typescript
// 示例 1：测试组件 + hooks + context (jsdom)
/**
 * @jest-environment jsdom
 */
test('WalletConnect 集成测试', () => {
  render(
    <WalletProvider>
      <WalletConnect />
    </WalletProvider>
  );

  fireEvent.click(screen.getByText('连接钱包'));
  expect(screen.getByText('已连接')).toBeInTheDocument();
});

// 示例 2：测试 API + 数据库 (node)
test('创建用户流程', async () => {
  const user = await createUser({ name: 'test' });
  const found = await getUserById(user.id);
  expect(found.name).toBe('test');
});
```

**可以使用：**
- jsdom 环境（前端集成）
- node 环境（后端集成）
- 或真实浏览器（复杂场景）

---

### 3. E2E 测试 (End-to-End Test)

**定义：** 测试**完整的用户流程**，从前端到后端

**环境：** **必须使用真实浏览器**

**示例场景：**
```typescript
// 使用 Playwright
test('完整的购买流程', async ({ page }) => {
  // 1. 打开网站
  await page.goto('https://myshop.com');

  // 2. 搜索商品
  await page.fill('input[type=search]', 'iPhone');
  await page.press('input[type=search]', 'Enter');

  // 3. 点击商品
  await page.click('text=iPhone 15');

  // 4. 加入购物车
  await page.click('button:has-text("加入购物车")');

  // 5. 结账
  await page.click('a:has-text("购物车")');
  await page.click('button:has-text("结账")');

  // 6. 填写地址
  await page.fill('input[name=address]', '测试地址');

  // 7. 支付（假设用测试环境）
  await page.click('button:has-text("支付")');

  // 8. 验证订单成功
  await expect(page.locator('text=订单成功')).toBeVisible();
});
```

**为什么必须用真实浏览器：**
- ✅ 真实的渲染和布局
- ✅ 真实的用户交互（点击、滚动、拖拽）
- ✅ 真实的网络请求
- ✅ 真实的浏览器行为（跳转、刷新）
- ✅ 可以截图和录像

---

## 🔍 jsdom vs 真实浏览器对比

| 功能 | jsdom | 真实浏览器 (Playwright) |
|------|-------|------------------------|
| **DOM 操作** | ✅ 支持 | ✅ 支持 |
| **CSS 渲染** | ❌ 不渲染 | ✅ 真实渲染 |
| **布局计算** | ❌ 模拟（不准确） | ✅ 真实计算 |
| **用户交互** | ⚠️ 模拟（简单） | ✅ 真实交互 |
| **网络请求** | ⚠️ 需要 mock | ✅ 真实请求 |
| **Canvas/WebGL** | ❌ 不支持 | ✅ 支持 |
| **多页面导航** | ❌ 不支持 | ✅ 支持 |
| **浏览器 API** | ⚠️ 部分支持 | ✅ 完整支持 |
| **速度** | 🚀 快 | 🐢 慢 |
| **资源消耗** | 💚 小 | 🔴 大 |

---

## 🎯 环境选择决策树

```
你要测试什么？
│
├─ 纯函数、算法、数据处理
│  └─ ✅ node 环境 (Jest)
│
├─ React 组件（隔离测试）
│  └─ ✅ jsdom 环境 (Jest + @testing-library/react)
│
├─ DOM 操作、localStorage
│  └─ ✅ jsdom 环境 (Jest)
│
├─ 多个组件协作（前端集成）
│  ├─ 简单场景 → ✅ jsdom 环境 (Jest)
│  └─ 复杂场景 → ✅ 真实浏览器 (Playwright)
│
└─ 完整用户流程（E2E）
   └─ ✅ 真实浏览器 (Playwright/Cypress)
```

---

## 💡 实际项目配置示例

### 项目结构

```
my-dapp/
├── src/
│   ├── utils/           # 工具函数
│   ├── components/      # React 组件
│   └── hooks/          # React Hooks
│
├── tests/
│   ├── unit/           # 单元测试
│   │   ├── utils/      → node 环境
│   │   ├── components/ → jsdom 环境
│   │   └── hooks/      → jsdom 环境
│   │
│   ├── integration/    # 集成测试
│   │   └── *.test.tsx  → jsdom 或 Playwright
│   │
│   └── e2e/            # E2E 测试
│       └── *.spec.ts   → Playwright 必须用真实浏览器
│
├── jest.config.js      # Jest 配置（node + jsdom）
└── playwright.config.ts # Playwright 配置（真实浏览器）
```

---

### Jest 配置（单元测试 + 集成测试）

```javascript
// jest.config.js
module.exports = {
  // 默认 node 环境（快速）
  testEnvironment: 'node',

  // 单元测试和集成测试
  testMatch: [
    '**/tests/unit/**/*.test.ts',
    '**/tests/integration/**/*.test.ts'
  ],

  // 组件测试文件需要在顶部添加：
  // /**
  //  * @jest-environment jsdom
  //  */
};
```

---

### Playwright 配置（E2E 测试）

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // E2E 测试目录
  testDir: './tests/e2e',

  // 使用真实浏览器
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // 测试多个浏览器
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
```

---

## 📚 实际示例对比

### 单元测试（jsdom 环境）

```typescript
/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/Button';

describe('Button 组件单元测试', () => {
  test('应该渲染按钮', () => {
    render(<Button>点击我</Button>);
    expect(screen.getByText('点击我')).toBeInTheDocument();
  });

  test('点击时应该调用回调', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>点击</Button>);

    screen.getByText('点击').click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
```

**特点：**
- ✅ 只测试 Button 组件本身
- ✅ 隔离其他依赖
- ✅ 快速（毫秒级）
- ⚠️ 使用 jsdom（模拟 DOM）

---

### E2E 测试（真实浏览器）

```typescript
// tests/e2e/wallet-connect.spec.ts
import { test, expect } from '@playwright/test';

test('完整的钱包连接流程', async ({ page }) => {
  // 1. 打开 DApp
  await page.goto('http://localhost:3000');

  // 2. 点击"连接钱包"按钮
  await page.click('text=连接钱包');

  // 3. 选择 MetaMask
  await page.click('text=MetaMask');

  // 4. 等待 MetaMask 弹窗（真实的浏览器扩展）
  // 注意：这需要真实浏览器，jsdom 做不到
  const metamaskPopup = await page.waitForEvent('popup');

  // 5. 在 MetaMask 中确认连接
  await metamaskPopup.click('button:has-text("连接")');

  // 6. 回到主页面，验证连接成功
  await expect(page.locator('text=已连接')).toBeVisible();
  await expect(page.locator('text=0x')).toBeVisible(); // 显示地址

  // 7. 测试发送交易
  await page.click('text=发送');
  await page.fill('input[name=amount]', '0.1');
  await page.click('button:has-text("确认")');

  // 8. MetaMask 确认交易
  await metamaskPopup.click('button:has-text("确认")');

  // 9. 等待交易成功
  await expect(page.locator('text=交易成功')).toBeVisible({ timeout: 30000 });
});
```

**为什么必须用真实浏览器：**
- ❌ jsdom 不支持浏览器扩展（MetaMask）
- ❌ jsdom 不支持多窗口/弹窗
- ❌ jsdom 不支持真实的区块链交互
- ✅ Playwright 提供真实的浏览器环境

---

## 🎬 运行示例

### Jest（单元测试）

```bash
# 运行单元测试（node + jsdom）
$ pnpm test

PASS tests/unit/utils.test.ts (node 环境)
PASS tests/unit/Button.test.tsx (jsdom 环境)

Tests: 25 passed
Time: 2.5s
```

---

### Playwright（E2E 测试）

```bash
# 运行 E2E 测试（真实浏览器）
$ pnpm playwright test

Running 3 tests using 3 workers
  ✓ [chromium] wallet-connect.spec.ts (15s)
  ✓ [firefox] wallet-connect.spec.ts (18s)
  ✓ [webkit] wallet-connect.spec.ts (16s)

Tests: 3 passed
Time: 18s
```

---

## 📊 性能和成本对比

| 测试类型 | 环境 | 速度 | 成本 | 数量 |
|---------|------|------|------|------|
| **单元测试** | node/jsdom | 🚀 快<br>~10ms/test | 💚 低 | 1000+ |
| **集成测试** | jsdom/浏览器 | ⚡ 中等<br>~100ms/test | 💛 中等 | 100+ |
| **E2E 测试** | 真实浏览器 | 🐢 慢<br>~10s/test | 🔴 高 | 10+ |

---

## 🎯 总结

### jsdom 是什么？

```
jsdom = Node.js 中的 DOM 模拟器
      ≠ 真实浏览器
      ≠ E2E 测试工具
```

**用途：**
- ✅ React/Vue 组件的**单元测试**
- ✅ DOM 操作的**单元测试**
- ✅ 简单的**集成测试**
- ❌ **不适合** E2E 测试

---

### E2E 测试用什么？

```
E2E 测试 → 必须用真实浏览器
          → Playwright / Cypress / Puppeteer
          ≠ jsdom
```

---

### 快速记忆

```
单元测试 (Unit):
  纯逻辑 → node 环境
  组件   → jsdom 环境

集成测试 (Integration):
  简单 → jsdom 环境
  复杂 → 真实浏览器

E2E 测试:
  必须 → 真实浏览器
```

---

## 🔗 相关资源

- **Jest 文档:** https://jestjs.io/
- **Testing Library:** https://testing-library.com/
- **Playwright:** https://playwright.dev/
- **Cypress:** https://www.cypress.io/

---

## 💡 推荐阅读顺序

1. 本文档 - 理解测试类型和环境
2. `ENVIRONMENT_GUIDE.md` - jsdom vs node 详解
3. `QUICK_REFERENCE.md` - 快速参考
4. `JEST_WORKFLOW.md` - Jest 执行流程
