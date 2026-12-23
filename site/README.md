# 小煌鸭的小站 · LittleHuangDuck

用 [Astro](https://astro.build) 搭建的个人站点：首页 + 博客 + 作品集 + 关于我 + 留言板 + 友链。

- 线上地址：<https://echoes.chat>
- 仓库：<https://github.com/LittleHuangDuck/littlehuangduck.github.io>
- 部署：GitHub Pages（GitHub Actions，实际生效的 workflow 在仓库根目录 `.github/workflows/deploy.yml`）

## 本地开发

需要 Node.js 22.23.4+（推荐 24，GitHub Actions 也使用 Node 24）。在 `site/` 目录下：

```bash
npm install        # 安装依赖（只需第一次）
npm run dev        # 启动本地预览：http://localhost:4321
npm run build      # 生成静态站点到 dist/
npm run preview    # 预览构建结果
npm run check      # Astro / TypeScript 类型检查
```

> Windows 上如果 `npm` 报执行策略问题，可以用 `npm.cmd` 或 `npx astro build`。

## 目录结构

```
site/
├─ public/                # 原样复制到产物的静态文件
│  ├─ CNAME               # 自定义域名：echoes.chat
│  ├─ favicon.svg
│  └─ og.png              # 社交分享图
├─ src/
│  ├─ config.ts           # 站点信息、导航、giscus 配置（最常改）
│  ├─ data/projects.ts    # 作品集、友链数据
│  ├─ content/blog/       # 博客文章（Markdown）
│  ├─ components/         # 导航、卡片、评论、搜索等组件
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/              # 路由页面
│  ├─ scripts/main.ts     # 交互：主题、搜索、粒子、复制、筛选…
│  └─ styles/global.css   # 全局样式
└─ astro.config.mjs
```

## 写一篇新文章

在 `site/src/content/blog/` 下新建一个 `.md` 文件，开头写上 frontmatter：

```md
---
title: 文章标题
description: 一句话摘要（会显示在列表和搜索结果里）
pubDate: 2026-12-24
# updatedDate: 2026-12-25   # 可选
tags: [建站, Astro]
category: 建站
# draft: true               # 草稿不会发布
---

正文从这里开始……
```

保存后运行 `npm run dev`，文章会自动出现在 `/blog/`、首页、归档、标签页、RSS 和站内搜索里。

## 常改的地方

| 想改什么 | 改哪里 |
| --- | --- |
| 站点标题、简介、标语（tagline）、首页打字机文案 | `site/src/config.ts` → `SITE`、`TYPEWRITER_PHRASES` |
| 导航菜单 | `site/src/config.ts` → `NAV` |
| 评论功能（giscus） | `site/src/config.ts` → `GISCUS`（需要填 `categoryId`） |
| 作品集 / 友链 | `site/src/data/projects.ts` |
| 配色、圆角、阴影 | `site/src/styles/global.css` 顶部 CSS 变量 |

## 评论区（giscus）

评论使用 GitHub Discussions，通过 giscus 嵌入：

1. 在 GitHub 仓库 Settings → General → Features 里勾选 **Discussions**，并确认存在 `General` 分类（或换成其他分类名）。
2. 打开 <https://giscus.app>，输入仓库 `LittleHuangDuck/littlehuangduck.github.io`，按提示安装 giscus 应用并授权。
3. 把页面里生成的 `data-category-id` 填到 `site/src/config.ts` 的 `GISCUS.categoryId`。
4. 重新构建部署，文章底部和留言板就会出现评论区。未配置时会显示「评论区还在装修中」的提示。

## 部署

推送到 `main` 后，仓库根目录的 `.github/workflows/deploy.yml` 会自动在 `site/` 里 `npm ci && npm run build`，并把 `site/dist` 部署到 GitHub Pages。

首次部署前需要：

1. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
2. 在 Pages 页面确认自定义域名是 `echoes.chat`（`public/CNAME` 已写好；仓库根目录的旧 `CNAME` 不会影响 Actions 部署）。
3. DNSPod 里把 `echoes.chat`（以及 `www`）指向 GitHub Pages（现有配置保持不变即可）。

## 说明

- 交互脚本在 `src/scripts/main.ts`，包括深浅色切换、移动端导航、打字机、站内搜索（`/search.json`）、鼠标粒子特效（`/` 或 `Ctrl+K` 打开搜索，右下角星形按钮开关粒子）、代码块复制、回到顶部、博客筛选和 giscus 懒加载。
- 旧版静态站点文件仍保留在仓库根目录作为历史记录，不参与新的构建。
