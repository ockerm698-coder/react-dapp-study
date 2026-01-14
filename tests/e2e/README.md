# E2E 测试文档

本项目使用 [Playwright](https://playwright.dev/) 进行端到端（E2E）测试。

## 快速开始

### 1. 安装依赖

```bash
# 已在项目中安装 Playwright
pnpm install

# 安装浏览器（首次使用时需要）
npx playwright install chromium/firefox/webkit
```

### 2. 运行测试

```bash
# 运行所有 E2E 测试（无头模式）
pnpm test:e2e

# 使用 UI 模式运行（推荐）
pnpm test:e2e:ui

# 有头模式（可以看到浏览器）
pnpm test:e2e:headed

# 调试模式
pnpm test:e2e:debug

# 查看测试报告
pnpm test:e2e:report
```

## 测试示例

### Google 搜索测试

当前项目包含一个完整的 Google 搜索测试示例，位于 `tests/e2e/example.spec.ts`：

```typescript
test('访问 Google 首页并搜索 playwright', async ({ page }) => {
  // 访问 Google 首页
  await page.goto('https://www.google.com');

  // 定位搜索框并输入
  const searchBox = page.locator('textarea[name="q"], input[name="q"]').first();
  await searchBox.fill('playwright');
  await searchBox.press('Enter');

  // 验证搜索结果
  await expect(page).toHaveURL(/google\.com\/search/);
  await expect(page.locator('body')).toContainText('playwright', { ignoreCase: true });
});
```

## 项目结构

```
tests/e2e/
├── README.md              # 本文档
├── example.spec.ts        # 测试示例
└── pages/                 # Page Object 模式（可选）
    ├── BasePage.ts        # 基础页面类
    └── HomePage.ts        # 首页页面对象
```

## 配置说明

测试配置位于根目录的 `playwright.config.ts`：

- **测试目录**: `./tests/e2e`
- **超时时间**: 30 秒
- **浏览器**: Chromium、Firefox、WebKit
- **报告**: HTML、JSON
- **截图/视频**: 失败时自动保存

### 测试本地应用

如果要测试本地应用，修改 `playwright.config.ts` 中的 `webServer` 配置：

```typescript
webServer: {
  command: 'npm run start',
  port: 8080,
  timeout: 120 * 1000,
  reuseExistingServer: !process.env.CI,
},
```

然后在测试中使用相对路径：

```typescript
await page.goto('/');  // 访问 http://localhost:8080/
```

## 编写测试

### 基本结构

```typescript
import { test, expect } from '@playwright/test';

test.describe('功能描述', () => {
  test.beforeEach(async ({ page }) => {
    // 每个测试前的准备工作
    await page.goto('/');
  });

  test('测试用例描述', async ({ page }) => {
    // 测试步骤
    await page.click('button');

    // 断言
    await expect(page.locator('.result')).toBeVisible();
  });
});
```

### 常用操作

```typescript
// 导航
await page.goto('https://example.com');

// 定位元素
const button = page.locator('button');
const byText = page.getByText('提交');
const byRole = page.getByRole('button', { name: '提交' });

// 交互
await button.click();
await page.fill('input[name="email"]', 'test@example.com');
await page.selectOption('select', 'option1');
await page.press('input', 'Enter');

// 断言
await expect(button).toBeVisible();
await expect(page).toHaveURL(/success/);
await expect(page).toHaveTitle(/成功/);
```

### Page Object 模式

使用 Page Object 模式组织代码（参考 `pages/` 目录）：

```typescript
import { HomePage } from './pages/HomePage';

test('使用 Page Object', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.visit();
  await homePage.clickNavLink('关于');
  expect(await homePage.isLoaded()).toBe(true);
});
```

## 最佳实践

1. **使用有意义的测试描述**: 清晰描述测试目的
2. **独立的测试用例**: 每个测试应该独立运行
3. **避免硬编码延迟**: 使用 `waitFor` 而不是 `setTimeout`
4. **使用 Page Object**: 提高代码可维护性
5. **适当的断言**: 验证关键的业务逻辑
6. **失败时截图**: 配置已启用，失败时自动截图

## 调试技巧

### 1. 使用 UI 模式

```bash
pnpm test:e2e:ui
```

UI 模式提供可视化界面，可以逐步执行测试。

### 2. 使用调试器

```bash
pnpm test:e2e:debug
```

### 3. 慢动作模式

```typescript
test.use({ slowMo: 1000 }); // 每个操作延迟 1 秒
```

### 4. 查看追踪

失败的测试会自动生成追踪文件，可以在报告中查看：

```bash
pnpm test:e2e:report
```

## CI/CD 集成

在 CI 环境中运行：

```bash
# CI 环境会自动检测，启用重试和单线程模式
pnpm test:e2e
```

## 资源链接

- [Playwright 官方文档](https://playwright.dev/)
- [Playwright API 参考](https://playwright.dev/docs/api/class-playwright)
- [测试最佳实践](https://playwright.dev/docs/best-practices)
