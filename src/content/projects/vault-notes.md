---
title: Vault Notes
titleEn: Vault Notes
summary: 把散落的 Markdown 笔记编译成可检索、可互链的静态知识库。
summaryEn: Compiles scattered Markdown notes into a searchable, interlinked static knowledge base.
type: other
tech: [Node.js, Pagefind, Markdown]
cover: /covers/vault-notes.svg
featured: false
order: 6
date: 2026-02-11
links:
  repo: https://github.com/example/vault-notes
---

## 背景

笔记散在三四个目录里，命名随意，找东西基本靠记忆。想要的是一个能全文检索、能顺着链接走的本地站点。

## 挑战

链接解析是最容易腐化的一环：文件名一改，`[[wikilink]]` 全断。

## 方案

- 构建前先扫一遍所有文件，建立「文件名 / 标题别名 / 路径」三套索引
- 断链不报错中断，而是替换成带删除线的原文本，构建后统一列出报告
- 检索用 Pagefind，索引随构建产物一起生成，不需要服务端

## 结果

2,100 篇笔记，构建 11 秒，索引 3.4 MB。断链报告成了我每周清理的入口。
