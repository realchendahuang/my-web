---
title: 用 Markdown 和 Git 维护内容，能走多远
titleEn: How Far Can Markdown and Git Take Content Maintenance
summary: 个人站在什么规模下不需要 CMS，以及跨过那条线时该接什么。
summaryEn: At what scale a personal site does not need a CMS, and what to plug in once it crosses that line.
date: 2026-01-15
tags: [工程实践, 静态站点]
---

个人站最容易过度工程化的地方，是内容管理。

## 两人以下，Git 就是最好的 CMS

Git 天然具备 CMS 该有的能力：版本历史、差异对比、回滚、多人协作、审计。缺的只是一个表单界面。

内容量在几十到几百条时，编辑器里的 Markdown 体验往往**比任何 CMS 都好**——补全、跳转、拼写检查都在。

## 那条线在哪

我自己的判断标准有三个，命中任意两个就该考虑接 CMS：

1. 想在手机或平板上改内容
2. 有非开发者参与写作
3. 内容里有大量结构化字段，且经常调整字段定义

## 跨线后接什么

优先考虑**直接对接 Git 仓库**的方案，而不是引入数据库：

- **Pages CMS**：托管版免费，GitHub App 授权，仓库里放一个 `.pages.yml` 声明字段，编辑保存即 commit。不需要自建 OAuth 服务器。
- **Decap CMS / TinaCMS**：功能更全，但认证路径更重（Decap 默认依赖 Netlify 的 OAuth 代理，自建代理是要长期维护的服务）。

关键区别在于**内容是否仍然住在仓库里**。一旦搬进数据库，你就同时失去了 Git 的所有好处，并新增了一个要备份的东西。

## 我的选择

现在纯 Git + Markdown。不是因为它更「正确」，而是因为**还没跨过那条线**。但目录结构和 frontmatter 字段是照着 Pages CMS 能直接映射的形状写的，将来接只是加一个配置文件，内容一行都不用改。

这不是省事，是**给未来的自己留退路**。
