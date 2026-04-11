# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此仓库中工作时提供指导。

## 项目概述

单文件待办应用「墨记」，采用中国水墨风格设计。整个应用仅有一个 `index.html` 文件，包含 HTML、CSS 和 JavaScript。

## 开发方式

直接在浏览器中打开 `index.html` 即可。无需构建、无依赖、无需服务器。

```bash
open index.html
```

## 架构

- **单文件结构**：`index.html` 包含所有标记、样式和逻辑
- **状态管理**：`tasks` 数组通过 localStorage 持久化，键名为 `'moji-tasks'`
- **渲染方式**：命令式 `render()` 函数，每次状态变更时重建任务列表
- **字体**：通过 CDN 加载 Google Fonts（Noto Serif SC、ZCOOL XiaoWei）
- **界面语言**：中文（zh-CN）

## 设计约束

- 保持水墨风格：纸色背景、衬线字体、微妙噪点纹理
- `:root` 中的 CSS 变量控制配色方案，需保持一致使用
- 所有用户可见文本均为中文
- 通过 `escapeHtml()` 防止 XSS，所有用户输入渲染为 HTML 前必须转义

