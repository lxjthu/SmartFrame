# SmartFrame — AI 辅助的可视化框架设计器

SmartFrame 是一个基于 React 的交互式画布应用，支持：
- 输入自然语言描述，AI 生成结构化 CSV 蓝图
- 在画布中拖拽、缩放、编辑节点与样式
- 一键导出可直接部署的静态 HTML 网页或 PNG 图片
- 带风格主题切换与属性面板
- 本地设置 API Key 后使用 AI 的生成、优化、分解能力

适合快速构建产品框架、复盘板块、知识结构、方案拆解等。

---

## 功能概览

- 导出静态网页：在应用中“导出 → 导出 HTML 网页”，生成一个可上传部署的单页（`Tailwind` 通过 CDN 引入，交互脚本内嵌），见 `d:\code\smartframe\App.jsx:473-650`
- PNG 导出：借助 `html2canvas`（按需 CDN 加载），见 `d:\code\smartframe\App.jsx:447-471`
- AI 生成功能（需 API Key）：
  - 生成蓝图：`generatePlan` 请求，见 `d:\code\smartframe\App.jsx:653-676`
  - 分解节点：`decomposeNode` 请求，见 `d:\code\smartframe\App.jsx:678-712`
  - 优化布局：`optimizeLayoutInternal` 请求，见 `d:\code\smartframe\App.jsx:714-743`
- 画布与节点：
  - 动态渲染与主题样式：`d:\code\smartframe\App.jsx:941-991`
  - 拖拽交互组件：`DraggableNode`，见 `d:\code\smartframe\App.jsx:1101-1136`
- 风格主题库与类名生成：`d:\code\smartframe\App.jsx:92-199`
- AI 提示词配置面板：`PromptEditorPanel`，见 `d:\code\smartframe\App.jsx:243-322`

---

## 快速使用（无需构建）

1) 打开应用，完成布局
- 输入描述并点击“生成设计蓝图”→“渲染画布”
- 在画布上拖拽/缩放/编辑节点，右侧属性面板调整样式与位置

2) 导出静态网页
- 右上角点击“导出 → 导出 HTML 网页”
- 会下载 `smartframe-<style>.html`，双击即可在浏览器预览
- 上传到任意服务器（Nginx/Apache/Netlify/Vercel/GitHub Pages）即可对外访问

3) 导出图片
- 右上角“导出 PNG 图片”，生成高分辨率 PNG 文件

说明：
- 导出的 HTML 单页内含交互脚本与 `Tailwind` CDN，不含 AI 能力（AI 操作属于 React 应用内逻辑）

---

## 完整应用部署（React 打包上线）

当你需要在线使用“AI 生成/优化/分解”等功能，并保持完整的应用体验，建议用构建工具（如 Vite）打包部署。

### 目录结构建议

- `index.html`：入口页面，建议使用 CDN 版 Tailwind
- `src/main.jsx`：挂载 React 根组件
- `src/App.jsx`：你的应用组件（当前项目已有的 `App.jsx` 建议移动到 `src/`）

### 示例文件

- index.html
```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SmartFrame</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="min-h-screen bg-gray-50">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- src/main.jsx
```js
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
```

- package.json（最小示例）
```json
{
  "name": "smartframe",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.453.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

### 本地运行与打包

- 安装依赖：`npm install`
- 本地预览：`npm run dev`
- 构建产物：`npm run build`，生成 `dist/`
- 部署：上传 `dist/` 到服务器
  - Nginx：`root /path/to/dist;`，为 SPA 可加 `try_files $uri /index.html;`

---

## AI 能力与密钥设置

- 应用内支持通过弹窗设置 API Key，存储在浏览器 `localStorage` 中，之后即可启用 AI 功能
- 初次使用 AI 功能未设置密钥时会自动弹窗提示
- 安全建议：
  - 个人/内部使用：前端本地保存密钥即可
  - 正式生产：建议后端代理隐藏密钥，前端调用你的后端，再由后端转发到 Google Generative Language API

相关代码入口：
- 生成蓝图：`d:\code\smartframe\App.jsx:653-676`
- 分解节点：`d:\code\smartframe\App.jsx:678-712`
- 优化布局：`d:\code\smartframe\App.jsx:714-743`
- 提示词面板：`d:\code\smartframe\App.jsx:243-322`

---

## CSV 数据格式

AI 生成与布局优化均使用 CSV 表达图形节点：

- 表头：`id,type,label,parentId,theme,x,y,width,height`
- `type`：`root | header | section | card | text | footer | group`
- `theme`：`blue | green | yellow | purple | red | gray`
- 布局单位：百分比（0–100）
  - 典型规范（见系统提示词）：Header `y=0,height=10`；Sections `y≈12–85`；Footer `y=88,height=10`

解析函数：`parseCSV`，见 `d:\code\smartframe\App.jsx:52-79`

---

## 画布操作与快捷键

- 选择：点击节点（支持多选：`Shift/Ctrl/Meta`）
- 拖拽：按住节点拖动（百分比定位）
- 缩放：在导出 HTML 单页中，选中后右下角可缩放（React 画布以属性面板改尺寸）
- 文本编辑：双击节点进入编辑（导出 HTML 单页内也支持）
- 键盘微移：方向键（细移动），`Shift + 方向键`（快移动）
- 复制粘贴（导出 HTML 单页）：`Ctrl/Cmd + C`，`Ctrl/Cmd + V`
- 删除：`Delete/Backspace`

拖拽组件：`DraggableNode`，见 `d:\code\smartframe\App.jsx:1101-1136`

---

## 风格主题

内置主题与类名生成：`STYLES`，见 `d:\code\smartframe\App.jsx:92-199`
- `default`、`glass`、`academic`、`neobrutalism`、`cyberpunk`、`mesh`
- 支持切换风格并即时应用到画布与导出网页

---

## Git 使用与常见问题

初始化仓库（首次）：
```powershell
cd /d d:\code\smartframe
git init
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
git config --global core.autocrlf true
```

忽略文件：
- 在 `d:\code\smartframe\.gitignore` 写入（示例）：
- 
提交与推送：
```powershell
git status
git add .
git commit -m "init: project setup"
git branch -M main
git remote add origin https://github.com/<你的用户名>/smartframe.git
git push -u origin main
```

常见错误：
- `fatal: not a git repository`：需先在项目根执行 `git init`
- 推送失败（权限问题）：检查远程地址与权限，或改用 SSH 并配置公钥
- 行为冲突：使用 `git pull --rebase origin main` 保持线性历史

---

## 部署方案（示例）

- 静态单页（导出 HTML）：
  - 上传 `smartframe-<style>.html` 到服务器
  - 作为首页可重命名为 `index.html`
- Nginx（SPA 构建产物）：
```nginx
server {
  listen 80;
  server_name your.domain;
  root /var/www/smartframe/dist;
  location / {
    try_files $uri /index.html;
  }
}
```
- Netlify/Vercel/GitHub Pages：直接上传 `dist/` 或连接仓库并启用构建

---

## 故障排查

- AI 生成失败：
  - 是否已设置 API Key
  - 网络是否可访问 `generativelanguage.googleapis.com`
  - 提示词与描述是否为空
- 导出图片失败：
  - 浏览器是否成功加载 `html2canvas` CDN（见 `d:\code\smartframe\App.jsx:463-471`）
- 静态单页样式不生效：
  - 检查页面是否能访问 `https://cdn.tailwindcss.com`
- 画布拖拽无效：
  - 确认选中状态与事件是否被其他元素拦截（参考 `DraggableNode` 与导出 HTML 脚本）

---

## 许可协议

- MIT

---

## 致谢

- 图标：`lucide-react`
- 布局与样式：Tailwind（CDN 版）
- 模型服务：Google Generative Language API

。