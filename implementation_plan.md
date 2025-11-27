# 前端国际化 (i18n) 实施计划

## 目标
让 ValueCell 前端界面支持中文显示，并实现语言切换功能。

## 1. 依赖安装
- 安装 `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `i18next-http-backend`。

## 2. 基础设施搭建
- **创建 i18n 配置文件**: `frontend/src/lib/i18n.ts`。
- **配置翻译资源加载**: 
  - 方案 A: 使用后端提供的 API (`/api/v1/i18n/translations`)。
  - 方案 B: 在前端创建本地 JSON 文件 (作为后备)。我们将优先尝试复用后端已有的翻译资源。
- **全局注入**: 在 `frontend/src/root.tsx` 中初始化 i18n。

## 3. 文本提取与替换 (逐步进行)
- **侧边栏**: `frontend/src/components/valuecell/app-sidebar.tsx` (Home, Strategy, Market, Setting)。
- **首页**: `frontend/src/app/home/page.tsx` (Deep Research, Automated Trading 等)。
- **设置页**: `frontend/src/app/setting/_layout.tsx` (恢复被注释的语言设置入口)。

## 4. 功能实现
- **语言切换**: 在设置页面实现语言切换逻辑，修改 `USER_LANGUAGE` 常量或通过 Context 管理语言状态。

## 5. 提交代码
- 创建新分支 `feat/frontend-i18n`。
- 提交更改。

## 验证计划
1. 启动服务，检查界面是否自动变为中文（根据浏览器语言或默认设置）。
2. 在设置页面尝试切换语言，验证界面是否即时更新。
