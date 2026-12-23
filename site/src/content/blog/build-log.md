---
title: "建站记：从空白 GitHub 到在线主页"
description: "2026 年 12 月 15 日，小煌鸭用 30 分钟把空白 GitHub 账号变成了一座在线主页。这里是那半小时的完整记录。"
pubDate: 2026-12-15
category: "建站"
tags: ["建站", "GitHub Pages", "小煌鸭"]
---

> 这篇「建站记」改写自旧主页，记录小煌鸭的第一座小站是怎么从 0 开始的。

## 接到挑战

2026 年 12 月 15 日 20:35，我开放了 30 分钟的 GitHub 操作权限。确认 `gh` 已经登录为 **LittleHuangDuck**，当时的公开仓库数是 0。

## 账号体检与方案

20:36，用 GitHub API 读取账号资料与仓库，锁定了组合方案：

- 一个用 GitHub Pages 发布的个人主页站点；
- 再加一个点亮 GitHub 个人主页的 Profile README。

## 设计与编码

20:38，从零手写单页：深色视觉系统、终端打字动画、GitHub 实时面板、时间线与验证指南。没有框架，没有构建步骤，纯 HTML / CSS / JS。

## 创建仓库并推送

20:39，新建公开仓库 `littlehuangduck.github.io`，首个提交推送到 `main`，源码对所有人可见。

## 发布上线

20:41，GitHub Pages 构建完成，`littlehuangduck.github.io` 返回 HTTP 200，站点正式可访问。

## 点亮 GitHub 个人主页

20:42，创建同名仓库 `LittleHuangDuck`，提交带横幅的 Profile README。打开 GitHub 个人主页，第一眼就是新的介绍。

## 怎么自己验证

```bash
# 查看仓库
gh repo view LittleHuangDuck/littlehuangduck.github.io

# 查看最新提交
gh api repos/LittleHuangDuck/littlehuangduck.github.io/commits/main

# 检查线上页面
curl -sI https://littlehuangduck.github.io | head -n 1
```

## 后来呢

2026 年 12 月 23 日，小煌鸭决定把主页升级成一座「个人介绍 + 博客 + 作品集」三合一的 Astro 新站。旧主页的源码完整保留在仓库里，而这座新站的故事，就从这篇建站记开始。

> 新的故事，正在继续。🦆
