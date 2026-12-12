---
title: Mono Router
titleEn: Mono Router
summary: 一个零依赖的请求分发器，用来在单文件里声明式地组织路由。
summaryEn: A dependency-free request dispatcher for declaring routes in a single file.
type: library
tech: [TypeScript, Deno]
cover: /covers/mono-router.svg
featured: true
order: 3
date: 2026-06-21
links:
  repo: https://github.com/example/mono-router
---

## 背景

小项目的路由往往只有十几条，却要为此引入一整套框架。Mono Router 的想法很简单：把路由表写成一段声明，让分发改成一个纯函数。

## 挑战

难点是**错误处理的一致性**：中间件抛错、参数解析失败、404 与 405 的区分，这些在框架里通常由框架兜底，自己写就很容易漏。

## 方案

- 路由表是一个扁平数组，不做前缀树——路由少的时候，线性匹配更快也更好调试
- 用类型推导把路径参数从字符串字面量里提取出来，编译期就能报错
- 统一的结果类型 `{ status, headers, body }`，错误处理收敛到一处

## 结果

单文件 240 行，零运行时依赖，冷启动 3ms。够用，不打算做成框架。
