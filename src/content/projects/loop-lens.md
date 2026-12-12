---
title: Loop Lens
titleEn: Loop Lens
summary: 一个把长视频按语义切片、再反向检索片段的实验工具。
summaryEn: An experiment that slices long videos by meaning and lets you search back into the fragments.
type: ai-agent
tech: [Python, Whisper, Vector DB]
cover: /covers/loop-lens.svg
featured: true
order: 2
date: 2026-08-02
links:
  repo: https://github.com/example/loop-lens
---

## 背景

录了几十小时的会议与课程视频，想找「当时讲异步那一段」却只能拖进度条。Loop Lens 试图把这件事变成一次文本搜索。

## 挑战

切片粒度是个两难：切太细，检索命中但上下文支离破碎；切太粗，一个片段里混了好几个主题，向量表征被平均掉。

## 方案

- 先用 Whisper 做带时间戳的转写
- 按话题转折点做二次切分，而不是固定时长
- 每个片段保留前后各 15 秒的上下文窗口，检索命中后播放时自动扩边

## 结果

在 40 小时的测试集上，找片段的中位耗时从 4 分钟降到 20 秒。仍然会漏召回，尤其是口音重、术语多的段落。
