# 💑 情侣电子菜单

> 专为情侣设计的纯前端电子菜单系统 —— 无需后端，打开即用。

![Vue 3](https://img.shields.io/badge/Vue_3-4FC08D?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?logo=pinia&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

## ✨ 功能

| 功能 | 说明 |
|------|------|
| 🍽️ **菜品浏览** | 33 道菜品，6 大分类 + 子分类，支持横向滑动切换 |
| 🛒 **点单购物车** | 加购、数量修改、备注、半屏抽屉预览 |
| 💌 **互动留言板** | 双方留言气泡展示，支持角色切换发送 |
| 📊 **统计中心** | 总次数/总金额、近 7 天趋势图、菜品 Top 5 排行 |
| 🎨 **个性化主题** | 主题色（6 种预设 + 自定义）、暗色模式、字体切换、背景风格 |
| 💾 **数据持久化** | 所有数据存于浏览器 localStorage，刷新不丢失 |
| 🔔 **消息提醒** | 浏览器通知提醒新留言 |
| 📤 **数据导出/导入** | 支持 JSON 格式数据备份与恢复 |

## 🚀 开发

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:5173` 即可体验。

## 🏗️ 构建

```bash
npm run build    # 输出到 dist/
npm run preview  # 预览构建结果
```

## 🌐 部署（GitHub Pages）

本项目已配置 GitHub Actions 自动部署。推送至 `master` 分支后：

1. 在仓库 **Settings → Pages** 中确认 Source 为 **GitHub Actions**
2. 推送代码后 Actions 自动构建并部署
3. 访问 `https://<用户名>.github.io/dianzicaidan/`

## 🛠️ 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建**: Vite 8
- **状态管理**: Pinia
- **路由**: Vue Router 4 (Hash 模式)
- **样式**: Tailwind CSS 3 + CSS 变量主题系统
- **图表**: 纯 CSS 柱状图（无额外依赖）
- **存储**: localStorage

## 📁 项目结构

```
src/
├── components/     # 9 个可复用组件
├── pages/          # 5 个页面
├── stores/         # 6 个 Pinia store
├── mock/           # 模拟数据
├── utils/          # 工具函数
├── router/         # 路由配置
├── App.vue         # 主布局
└── main.ts         # 入口
```

## 📝 License

MIT
