---
title: Tidebox
titleEn: Tidebox
summary: 一个只做一件事的稍后读工具：按潮汐节奏回收你的阅读清单。
summaryEn: A read-later tool that does one thing, resurfacing saved links on a tide-like rhythm.
type: web-app
tech: [Astro, D1, Workers]
cover: /covers/tidebox.svg
featured: false
order: 5
date: 2026-03-17
links:
  demo: https://example.com/tidebox
---

## 背景

稍后读工具的失败模式很一致：收藏越来越多，打开越来越少。Tidebox 反过来做——它只在少数几个时刻把旧链接推回来。

## 挑战

如何在不打扰的前提下制造回访理由。通知太频繁会退订，太稀疏会被遗忘。

## 方案

- 每天只在固定的两个时间窗内推送，且一天最多三条
- 优先级按「保存时长 × 当前标签重叠度」算，老内容不会因为新内容涌入而被永久压底
- 没有未读计数，没有红点

## 结果

自用三个月，周活跃回访率稳定在 60% 左右。刻意不做多用户，因为推送节奏依赖个人作息。
