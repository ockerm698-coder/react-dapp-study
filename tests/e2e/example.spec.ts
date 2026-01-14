import { test, expect } from '@playwright/test';

/**
 * Google 搜索测试 - 实际可运行的示例
 */
test.describe('Google 搜索测试', () => {
  test('访问 Google 首页并搜索 playwright', async ({ page }) => {
    // 访问 Google 首页
    await page.goto('https://www.google.com');

    // 等待页面加载
    await page.waitForLoadState('networkidle');

    // 处理可能出现的 cookie 同意弹窗
    try {
      const acceptButton = page.locator('button:has-text("Accept all"), button:has-text("I agree"), button:has-text("Accept")').first();
      await acceptButton.click({ timeout: 3000 });
    } catch {
      // 如果没有弹窗，继续执行
    }

    // 定位搜索框并输入 "playwright"
    const searchBox = page.locator('textarea[name="q"], input[name="q"]').first();
    await searchBox.fill('playwright');

    // 按回车键或点击搜索按钮
    await searchBox.press('Enter');

    // 等待搜索结果页面加载
    await page.waitForLoadState('networkidle');

    // 验证搜索结果页面 URL
    await expect(page).toHaveURL(/google\.com\/search/);

    // 验证页面包含搜索关键词（更灵活的验证方式）
    await expect(page.locator('body')).toContainText('playwright', { ignoreCase: true });

    // 等待搜索结果容器出现（使用多个可能的选择器）
    const searchResults = page.locator('#search, #main, #rso, [role="main"]').first();
    await expect(searchResults).toBeVisible({ timeout: 10000 });

    console.log('✓ Google 搜索测试通过！');
  });
});

/**
 * 应用首页测试示例
 *
 * 注意：这些测试需要在本地应用运行时才能执行
 * 可以通过修改 playwright.config.ts 中的 webServer 配置来自动启动应用
 */
test.describe.skip('应用首页测试', () => {
  test.beforeEach(async ({ page }) => {
    // 在每个测试前访问首页
    await page.goto('/');
  });

  test('应该正确加载首页', async ({ page }) => {
    // 验证页面标题
    await expect(page).toHaveTitle(/React DApp/i);

    // 验证页面加载完成
    await expect(page.locator('body')).toBeVisible();
  });

  test('应该显示主要导航元素', async ({ page }) => {
    // 验证导航栏存在
    const nav = page.locator('nav').first();
    await expect(nav).toBeVisible();
  });

  test('应该能够进行基本交互', async ({ page }) => {
    // 等待页面加载完成
    await page.waitForLoadState('networkidle');

    // 查找可点击元素示例（根据实际应用调整）
    // const button = page.getByRole('button', { name: /connect/i });
    // await expect(button).toBeVisible();
    // await button.click();
  });
});

/**
 * 表单交互测试示例（已跳过）
 */
test.describe.skip('表单测试', () => {
  test('应该能够填写和提交表单', async ({ page }) => {
    await page.goto('/');

    // 填写表单示例（根据实际应用调整）
    // await page.fill('input[name="username"]', 'testuser');
    // await page.fill('input[name="email"]', 'test@example.com');

    // 提交表单
    // await page.click('button[type="submit"]');

    // 验证提交结果
    // await expect(page.locator('.success-message')).toBeVisible();
  });

  test('应该验证必填字段', async ({ page }) => {
    await page.goto('/');

    // 尝试提交空表单
    // await page.click('button[type="submit"]');

    // 验证错误信息
    // await expect(page.locator('.error-message')).toBeVisible();
  });
});

/**
 * 响应式设计测试示例（已跳过）
 */
test.describe.skip('响应式测试', () => {
  test('应该在移动端正确显示', async ({ page }) => {
    // 设置移动端视口
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // 验证移动端布局
    await expect(page.locator('body')).toBeVisible();
  });

  test('应该在平板端正确显示', async ({ page }) => {
    // 设置平板端视口
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    // 验证平板端布局
    await expect(page.locator('body')).toBeVisible();
  });
});
