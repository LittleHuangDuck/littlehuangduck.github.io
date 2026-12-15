# 小煌鸭 · 个人主页

一个由 **DeepSeek Harness** 在 30 分钟内从零搭建并部署的零依赖个人主页。

**在线访问：** <https://littlehuangduck.github.io/>

![小煌鸭个人主页预览](preview.png)

## 特点

- 纯 HTML / CSS / JS，无框架、无构建步骤、无外部依赖
- 深色视觉与响应式布局，手机与桌面都可用
- 终端打字动画、滚动显现、鼠标光晕（均尊重 `prefers-reduced-motion`）
- 直接读取 GitHub 公共 API，实时展示账号与仓库；API 不可用时回退到构建时快照
- 一键复制验证命令，提供完整的公开验证入口

## 本地预览

直接双击打开 `index.html`，或启动任意静态服务器：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 页面结构 |
| `styles.css` | 视觉系统与响应式样式 |
| `app.js` | 终端动画、滚动显现、GitHub 实时数据 |
| `favicon.svg` | 小鸭子图标 |
| `preview.png` | 线上页面预览截图 |

## 部署

站点通过 GitHub Pages 从 `main` 分支根目录发布。

## License

[MIT](LICENSE)
