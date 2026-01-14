import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright E2E 测试配置
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // 测试文件目录
  testDir: './tests/e2e',

  // 测试超时时间（30秒）
  timeout: 30 * 1000,

  // 每个 expect 的超时时间
  expect: {
    timeout: 5000,
  },

  // 失败时重试次数
  retries: process.env.CI ? 2 : 0,

  // 并发运行的测试数量
  workers: process.env.CI ? 1 : undefined,

  // 测试报告配置
  // ✅ 测试产物
  outputDir: 'test-results',
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'playwright-report/playwright-results.json' }],
    ['list'],
  ],

  // 全局配置
  use: {
    // 基础 URL，可以通过环境变量覆盖
    baseURL: process.env.BASE_URL || 'http://localhost:8080',

    // 浏览器上下文选项
    trace: 'on-first-retry', // 失败时记录追踪
    screenshot: 'only-on-failure', // 失败时截图
    video: 'retain-on-failure', // 失败时保留视频

    // 视口大小
    viewport: { width: 1280, height: 720 },

    // 操作超时时间
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },

  // 配置多个浏览器
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // 如果需要测试其他浏览器，先安装: npx playwright install firefox webkit
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    // 移动端测试（可选）
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],

  // 本地开发服务器配置（可选）
  // 如果需要测试本地应用，取消注释以下配置
  // webServer: {
  //   command: 'npm run start',
  //   port: 8080,
  //   timeout: 120 * 1000,
  //   reuseExistingServer: !process.env.CI,
  // },
});
