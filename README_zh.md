# sidebar-tidy

> 🌐 [English](README.md) | 简体中文

一个小巧的 DSH 网页端侧边栏插件：把会话列表排在插件行上方，并给插件行设置限高与独立滚动。装了很多插件后，会话列表依然可见；插件功能完全不受影响。

## 它做什么

- 用 flex `order` 在视觉上把会话区排到插件行上方（不改动 DOM 顺序）。
- 插件行限高 `32vh` 并带自己的滚动条；会话区占满剩余高度，最小 `200px`。
- 侧边栏折叠成窄条的状态完全不受影响。

## 安装

在 DSH 中：

```bash
dsh plugin add sidebar-tidy
```

如果是从本地目录或未发布到 npm 的代码安装，请按你所用 DSH 版本，把 `dsh plugin add` 指向本地目录或已发布的 tarball。

## 配置

无需配置。本插件只是客户端样式重排，没有任何设置项。

## 兼容性

DSH web profile（`dsh.client.platform: web`）。Bundle 清单中 `dsh.bundle.patch` 指向 `cordis.patch.yml`，它会向 profile 层栈插入一个 `sidebar-tidy` 插件条目。

## 开发

主要功能代码在 `lib/client.js`（浏览器端 CSS 注入）和 `lib/index.js`（空的宿主侧入口）。

## 协议

MIT
