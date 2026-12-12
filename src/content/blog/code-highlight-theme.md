---
title: 代码高亮该怎么随主题切换
titleEn: How Code Highlighting Should Follow the Theme
summary: 一份可用的双主题方案，以及为什么不要重新高亮。
summaryEn: A workable dual-theme approach, and why you should not re-highlight on toggle.
date: 2026-04-22
tags: [前端, 工程实践]
---

暗色模式做起来很容易，但代码块经常被漏掉——页面变黑了，代码块还是白的，像一块补丁。

## 常见但错误的做法

切换主题时重新跑一遍高亮器。问题有两个：慢，而且会把已经渲染好的 DOM 打乱，滚动位置、选中的文本都会跳。

## 正确的做法：一次渲染，两套颜色

Shiki 支持双主题输出，把两套配色都塞进同一个 `<span>` 的 CSS 变量里：

```js
// astro.config.mjs
markdown: {
  shikiConfig: {
    themes: { light: 'github-light', dark: 'github-dark' },
  },
}
```

生成的 HTML 里每个 token 都带 `--shiki-light` 和 `--shiki-dark` 两个变量，剩下的就是 CSS：

```css
.astro-code,
.astro-code span {
  color: var(--shiki-light) !important;
  background-color: var(--shiki-light-bg) !important;
}

.dark .astro-code,
.dark .astro-code span {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
}
```

切换主题只是给根节点加一个 class，没有任何重算。

## 首屏闪白

还有一个坑：如果主题判断放在 JS 加载之后，深色用户会先看到一瞬间的白屏。

解法是把判断塞进 `<head>` 里的内联脚本，在任何内容渲染之前就决定好：

```js
(function () {
  var stored = localStorage.getItem('theme');
  var dark = stored
    ? stored === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (dark) document.documentElement.classList.add('dark');
})();
```

阻塞了几微秒，换来零闪白，非常划算。

## 为什么不直接用 CSS 媒体查询

可以用，但那样就失去了手动切换。用户手动选了浅色，系统是深色，媒体查询会覆盖他的选择。**存储的偏好必须优先于系统偏好**，这是两个不同的意图。
