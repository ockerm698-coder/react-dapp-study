# Package Scripts 说明文档

本文档说明 `package.json` 中各个脚本命令的用途。

## 开发构建

### `dev`
- **命令**: `webpack --mode development`
- **说明**: 开发模式下的 webpack 构建命令

### `start`
- **命令**: `webpack serve --mode development`
- **说明**: 开发模式下的 webpack-dev-server 启动命令

## 生产构建

### `build`
- **命令**: `webpack --mode production`
- **说明**: 生产模式下的 webpack 构建命令

### `build:analyze`
- **命令**: `cross-env ANALYZE=true webpack --mode production`
- **说明**: 生产模式下的 webpack 构建命令，并生成分析报告

### `build:stats`
- **命令**: `webpack --mode production --profile --json > bundle-stats.json`
- **说明**: 生产模式下的 webpack 构建命令，并生成统计信息并保存到文件中

## 单元测试 (Jest)

### `test`
- **命令**: `jest`
- **说明**: 运行测试命令

### `test:watch`
- **命令**: `jest --watch`
- **说明**: 监听文件变化并运行测试

### `test:watchAll`
- **命令**: `jest --watchAll`
- **说明**: 监听所有文件并运行测试

### `test:coverage`
- **命令**: `jest --coverage`
- **说明**: 生成测试覆盖率报告

### `test:report`
- **命令**: `jest --coverage; open test-results/index.html`
- **说明**: 生成测试覆盖率报告并打开浏览器查看

## 端到端测试 (Playwright)

### `test:e2e`
- **命令**: `playwright test`
- **说明**: 使用 Playwright 进行端到端测试

### `test:e2e:ui`
- **命令**: `playwright test --ui`
- **说明**: 使用 Playwright 进行端到端测试并打开 UI

### `test:e2e:headed`
- **命令**: `playwright test --headed`
- **说明**: 使用 Playwright 进行端到端测试并以无头模式运行，打开无头浏览器

### `test:e2e:debug`
- **命令**: `playwright test --debug`
- **说明**: 使用 Playwright 进行端到端测试并以调试模式运行

### `test:e2e:report`
- **命令**: `playwright show-report test-results/playwright-report`
- **说明**: 使用 Playwright 进行端到端测试并生成报告

## 代码质量 (Biome)

### `biome:check`
- **命令**: `biome check .`
- **说明**: 代码质量检查和格式化（同时进行 lint 和 format）

### `biome:fix` ⭐ 推荐
- **命令**: `biome check --write .`
- **说明**: 检查并自动修复问题（推荐在提交前使用）

### `biome:format`
- **命令**: `biome format --write .`
- **说明**: 仅进行代码格式化

### `biome:lint`
- **命令**: `biome lint .`
- **说明**: 仅进行代码检查（不格式化）

### `biome:ci`
- **命令**: `biome ci .`
- **说明**: CI 模式：检查但不修改文件（用于 CI/CD 流程）

## 推荐工作流

### 日常开发
```bash
pnpm start           # 启动开发服务器
pnpm test:watch      # 监听模式运行测试
pnpm biome:fix       # 提交前自动修复代码问题
```

### 提交前检查
```bash
pnpm biome:check     # 检查代码质量
pnpm test            # 运行所有测试
pnpm build           # 确保生产构建成功
```

### CI/CD 流程
```bash
pnpm biome:ci        # 代码质量检查
pnpm test:coverage   # 测试覆盖率
pnpm build           # 生产构建
```
