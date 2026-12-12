---
title: Sigil CLI
titleEn: Sigil CLI
summary: 把重复的提交信息模板、分支命名与发布步骤收进一条命令。
summaryEn: Rolls repetitive commit templates, branch naming, and release steps into one command.
type: cli-tool
tech: [Rust, Git]
cover: /covers/sigil-cli.svg
featured: false
order: 4
date: 2026-05-08
links:
  repo: https://github.com/example/sigil-cli
---

## 背景

每次发版都要手打一遍：改版本号、生成 changelog、打 tag、推分支、写 release notes。步骤都对，但人总会错一步。

## 挑战

关键约束是**不能自动化到让流程失去可控性**。发布是不可逆的对外动作，工具应该把步骤标准化，而不是替人做决定。

## 方案

- 每条子命令都对应一个显式步骤，`sigil release --dry-run` 先打印完整计划
- 所有破坏性操作前要求确认，可通过 `--yes` 在 CI 里跳过
- changelog 从 Conventional Commits 生成，但允许手工覆盖其中一条

## 结果

发布耗时从平均 12 分钟降到 3 分钟，漏打 tag 的事故归零。
