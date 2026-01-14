# 测试环境对比速查表

## 🎯 一句话总结

```
jsdom    = DOM 模拟器（用于单元测试）
真实浏览器 = 完整浏览器（用于 E2E 测试）
node     = 纯 JS 运行时（用于逻辑测试）
```

---

## 📊 环境功能对比表

| 功能 | node | jsdom | 真实浏览器 |
|------|------|-------|-----------|
| **运行环境** | Node.js | Node.js | Chrome/Firefox/Safari |
| **document** | ❌ | ✅ 模拟 | ✅ 真实 |
| **window** | ❌ | ✅ 模拟 | ✅ 真实 |
| **CSS 渲染** | ❌ | ❌ | ✅ |
| **布局计算** | ❌ | ⚠️ 不准确 | ✅ |
| **用户交互** | ❌ | ⚠️ 模拟 | ✅ 真实 |
| **多页面导航** | ❌ | ❌ | ✅ |
| **浏览器扩展** | ❌ | ❌ | ✅ |
| **网络请求** | ✅ | ⚠️ 需 mock | ✅ 真实 |
| **速度** | 🚀🚀🚀 | 🚀🚀 | 🐢 |
| **成本** | 💚 | 💛 | 🔴 |

---

## 🎯 测试类型 vs 环境选择

```
┌─────────────────────────────────────────────────────┐
│  测试类型             推荐环境         工具          │
├─────────────────────────────────────────────────────┤
│  纯函数单元测试   →   node          Jest           │
│  组件单元测试     →   jsdom         Jest + RTL     │
│  DOM 操作测试     →   jsdom         Jest           │
│  简单集成测试     →   jsdom         Jest           │
│  复杂集成测试     →   真实浏览器     Playwright     │
│  E2E 测试         →   真实浏览器     Playwright     │
└─────────────────────────────────────────────────────┘
```

**RTL = React Testing Library**

---

## 🔍 jsdom 能做什么？

### ✅ jsdom 可以做

```typescript
/**
 * @jest-environment jsdom
 */

// ✅ 创建 DOM 元素
const div = document.createElement('div');

// ✅ 操作 DOM
div.textContent = 'Hello';
document.body.appendChild(div);

// ✅ 使用 localStorage
localStorage.setItem('key', 'value');

// ✅ 渲染 React 组件
render(<Button>Click</Button>);

// ✅ 模拟简单的点击
button.click();

// ✅ 查询 DOM
document.querySelector('.class');
```

---

### ❌ jsdom 不能做

```typescript
// ❌ 真实的 CSS 渲染
// getBoundingClientRect() 返回的是模拟值，不准确

// ❌ 真实的布局计算
// offsetWidth, offsetHeight 都是 0

// ❌ 复杂的用户交互
// 拖拽、滚动、手势等

// ❌ 多窗口/多标签页
// window.open() 不会真正打开新窗口

// ❌ 浏览器扩展
// MetaMask、其他 Chrome 扩展

// ❌ 真实的网络请求
// fetch 需要 mock

// ❌ Canvas/WebGL 渲染
// 只有基本的 API，不会真实渲染

// ❌ 真实的视频/音频
// 媒体播放不支持
```

---

## 🏗️ 测试金字塔（推荐比例）

```
       E2E
      /  \           10%  - 真实浏览器 - 慢、贵
     /────\
    /      \
   / 集成测试 \       20%  - jsdom/浏览器 - 中速
  /──────────\
 /            \
/ 单元测试      \     70%  - node/jsdom - 快、便宜
\──────────────/
```

---

## 💰 成本对比（运行 100 个测试）

| 环境 | 时间 | CI 成本 | 维护成本 |
|------|------|---------|---------|
| node | ~1秒 | 💚 低 | 💚 低 |
| jsdom | ~3秒 | 💚 低 | 💚 低 |
| 真实浏览器 | ~5分钟 | 🔴 高 | 🔴 高 |

---

## 🎬 实际使用场景

### 场景 1: DApp 钱包连接

#### 单元测试（jsdom）
```typescript
/**
 * @jest-environment jsdom
 */
test('WalletButton 组件', () => {
  render(<WalletButton />);
  expect(screen.getByText('连接钱包')).toBeInTheDocument();
});
```
**时间: ~50ms**

---

#### E2E 测试（真实浏览器）
```typescript
test('完整钱包连接流程', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('text=连接钱包');

  // 真实的 MetaMask 交互
  const metamask = await page.waitForEvent('popup');
  await metamask.click('button:has-text("连接")');

  await expect(page.locator('text=0x')).toBeVisible();
});
```
**时间: ~15秒**

---

### 场景 2: 计算器逻辑

#### 单元测试（node）
```typescript
// 不需要 @jest-environment jsdom

test('add 函数', () => {
  expect(add(1, 2)).toBe(3);
});
```
**时间: ~5ms**
**环境: node（最快）**

---

## 🎯 决策流程图

```
开始测试
    ↓
需要测试用户完整流程？
├─ 是 → 使用真实浏览器（Playwright）→ E2E 测试
└─ 否 ↓

需要 DOM API？
├─ 是 → 使用 jsdom → 单元/集成测试
└─ 否 → 使用 node → 单元测试
```

---

## 📝 配置示例

### package.json
```json
{
  "scripts": {
    "test": "jest",                          // 单元测试（node + jsdom）
    "test:e2e": "playwright test",           // E2E 测试（真实浏览器）
    "test:all": "npm run test && npm run test:e2e"
  }
}
```

### jest.config.js（单元测试）
```javascript
module.exports = {
  testEnvironment: 'node',  // 默认 node
  testMatch: ['**/tests/unit/**/*.test.ts'],
};
```

### playwright.config.ts（E2E 测试）
```typescript
export default {
  testDir: './tests/e2e',
  use: {
    browserName: 'chromium',  // 真实浏览器
  },
};
```

---

## 🎓 学习路径建议

### 第 1 阶段: 单元测试
1. 学习 Jest（node 环境）
2. 学习 React Testing Library（jsdom 环境）
3. 写 70% 的测试

### 第 2 阶段: 集成测试
1. 继续使用 Jest + jsdom
2. 测试多个组件协作
3. 写 20% 的测试

### 第 3 阶段: E2E 测试
1. 学习 Playwright 或 Cypress
2. 测试关键用户流程
3. 写 10% 的测试

---

## ⚡ 快速记忆

```
node    = 纯逻辑测试      (最快)
jsdom   = 组件单元测试    (快)
浏览器  = E2E 完整流程    (慢)
```

```
单元测试   → node/jsdom   → Jest
E2E 测试   → 真实浏览器    → Playwright
```

```
jsdom ≠ E2E 测试
jsdom = DOM 模拟器（用于单元测试）
```
