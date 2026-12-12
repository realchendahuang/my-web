# 陈大红 · 作品与笔记

个人作品集与博客站点。Astro 静态生成，部署在 Cloudflare Pages。

## 开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
npm run preview  # 预览构建产物
```

Node 版本见 `.nvmrc`（22）。

## 内容维护

内容全部是仓库里的 Markdown，前台不需要任何后台：

| 类型 | 位置 | 说明 |
| --- | --- | --- |
| 作品 | `src/content/projects/*.md` | 一条一个文件，文件名即 URL slug |
| 文章 | `src/content/blog/*.md` | 支持 `.md` / `.mdx` |

改完文件 `git push` 到 `main`，Cloudflare Pages 自动构建上线。发布即 commit，随时可回滚。

### 作品 frontmatter

```yaml
title: 中文标题
titleEn: English Title
summary: 一句话简介
summaryEn: One-line summary in English
type: web-app | cli-tool | ai-agent | library | other
tech: [Astro, TypeScript]
cover: /covers/atlas-grid.svg
featured: true      # 首页精选
order: 1            # 列表排序
date: 2026-09-14
links:
  repo: https://github.com/...
  demo: https://...
draft: false
```

### 文章 frontmatter

```yaml
title: 中文标题
titleEn: English Title
summary: 摘要
summaryEn: Summary in English
date: 2026-11-28
updated: 2026-12-01   # 可选
tags: [工程实践]
draft: false
```

## 结构

```
src/
├── content.config.ts   # projects / blog 的字段校验
├── config/site.ts      # 站点名、联系方式、giscus 配置
├── i18n/index.ts       # 词条字典与路径互转
├── layouts/            # BaseLayout、HomeLayout
├── components/         # 卡片、导航、评论
├── views/              # 页面主体（中英共用）
├── pages/              # 中文路由（无前缀）
│   └── en/             # 英文路由
└── styles/global.css   # 主题变量与正文排版
```

## 双语策略

中文是默认语言，路径无前缀（`/`）；英文在 `/en` 下。卡片标题与简介双语，正文以中文为主，英文页面顶部会标注语言。新增英文全文时放 `<slug>.en.md`，路由会优先取它。

## 数据模型

- 作品列表按 `type`（作品类型）筛选，技术栈标签只展示不参与筛选
- 首页精选由 `featured: true` 控制，最多 6 个
- 草稿 `draft: true` 不会出现在任何列表与构建产物里

## 占位封面

`public/covers/*.svg` 由 `scripts/gen-placeholders.mjs` 生成（确定性伪随机，无外部依赖）：

```bash
node scripts/gen-placeholders.mjs
```

换成真实项目时，直接把 `cover` 字段指向自己的图片即可。

## 部署

Cloudflare Pages，项目名 `dahong-portfolio`，构建命令 `npm ci && npm run build`，输出目录 `dist`。

## 需求文档

完整的产品决策记录见 [docs/requirements.md](docs/requirements.md)。
