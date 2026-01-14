# Biome 配置说明文档

本文档说明 `biome.json` 中各个配置项的用途。

## Schema 定义

### `$schema`
- **值**: `https://biomejs.dev/schemas/2.3.10/schema.json`
- **说明**: Biome 配置文件的 JSON Schema 定义，提供智能提示和验证

## VCS (版本控制系统) 集成

### `vcs.enabled`
- **值**: `true`
- **说明**: 是否启用 VCS 集成
- **作用**: 开启后 `biome check .` 会自动检查 git 状态，只检查 git 认为有变化的文件
- **优势**: 大幅提升检查速度，避免重复检查未修改的文件

### `vcs.clientKind`
- **值**: `"git"`
- **说明**: 使用的 VCS 客户端类型
- **可选值**: `"git"`

### `vcs.useIgnoreFile`
- **值**: `true`
- **说明**: 是否使用 `.gitignore` 等忽略文件
- **作用**: Biome 会自动忽略 `.gitignore` 中定义的文件

## 文件处理配置

### `files.includes`
- **值**: `["src/**/*.ts", "src/**/*.tsx"]`
- **说明**: 要处理 src 下的所有 ts 和 tsx 文件
- **Glob 模式**:
  - `**` 表示匹配任意层级的目录
  - `*.ts` 匹配所有 TypeScript 文件
  - `*.tsx` 匹配所有 TypeScript JSX 文件

## 格式化配置

### `formatter.enabled`
- **值**: `true`
- **说明**: 是否启用格式化功能

### `formatter.indentStyle`
- **值**: `"tab"`
- **说明**: 缩进样式，使用制表符（Tab）
- **可选值**: `"tab"` | `"space"`

## 代码检查配置

### `linter.enabled`
- **值**: `true`
- **说明**: 是否启用代码检查（Linter）

### `linter.rules.recommended`
- **值**: `true`
- **说明**: 使用推荐的规则集
- **作用**: 启用 Biome 官方推荐的所有检查规则

## JavaScript 特定配置

### `javascript.formatter.quoteStyle`
- **值**: `"double"`
- **说明**: JavaScript/TypeScript 中字符串的引号风格，使用双引号
- **可选值**: `"double"` | `"single"`
- **示例**:
  - `"double"`: `const name = "Alice"`
  - `"single"`: `const name = 'Alice'`

## 代码辅助功能

### `assist.enabled`
- **值**: `true`
- **说明**: 是否启用辅助功能

### `assist.actions.source.organizeImports`
- **值**: `"on"`
- **说明**: 自动整理导入语句
- **作用**:
  - 移除未使用的导入
  - 按字母顺序排序导入
  - 合并来自同一模块的导入

## 配置总结

当前配置实现了以下功能：

1. **Git 集成**: 只检查有变化的文件，提升性能
2. **文件范围**: 仅处理 `src/` 目录下的 `.ts` 和 `.tsx` 文件
3. **代码风格**:
   - 使用 Tab 缩进
   - 使用双引号
4. **代码质量**: 启用推荐的 Lint 规则
5. **自动化**: 自动整理 import 语句

## 常见扩展配置

如果需要调整配置，可以参考以下示例：

### 添加更多文件类型
```json
"files": {
  "includes": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.js", "src/**/*.jsx"]
}
```

### 自定义缩进宽度（使用空格时）
```json
"formatter": {
  "enabled": true,
  "indentStyle": "space",
  "indentWidth": 2
}
```

### 自定义 Lint 规则
```json
"linter": {
  "enabled": true,
  "rules": {
    "recommended": true,
    "complexity": {
      "noForEach": "error"
    },
    "suspicious": {
      "noConsoleLog": "warn"
    }
  }
}
```

### 忽略特定文件
```json
"files": {
  "ignore": ["dist/**", "build/**", "*.config.js"]
}
```

## 相关命令

配置修改后，可以使用以下命令验证：

```bash
# 检查配置是否生效
pnpm biome:check

# 应用格式化和 Lint 修复
pnpm biome:fix
```

详细的命令说明请参考 `package_script.md`。
