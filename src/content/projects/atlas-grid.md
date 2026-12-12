---
title: Atlas Grid
titleEn: Atlas Grid
summary: 把零散的地理数据整理成可浏览的图层网格，支持离线检索。
summaryEn: Turns scattered geo data into browsable layer grids, with offline search.
type: web-app
tech: [Astro, MapLibre, SQLite]
cover: /covers/atlas-grid.svg
featured: true
order: 1
date: 2026-09-14
links:
  demo: https://example.com/atlas-grid
---

## 背景

手上的地理数据分散在十几个 Excel 和 GeoJSON 里，每次想找某条河流的测绘记录都要重新搜一遍。Atlas Grid 最初只是给自己写的一个索引脚本，后来长成了一个能点着看的界面。

## 挑战

真正的难点不在渲染，而在**数据清洗**：同一片区域在不同来源里的名称、坐标系、边界精度都不一样。直接合并会得到一张满是对不齐边界的图。

## 方案

- 引入一套轻量的实体归并规则，按「名称别名 + 空间包含关系」双条件判定是否同一个对象
- 图层按栅格切片缓存，首屏只加载视野内的瓦片
- 搜索走本地倒排索引，不依赖服务端

## 结果

数据从 17 个源合并成 2,300 条实体，常用查询的响应从十几秒降到 200ms 以内。
