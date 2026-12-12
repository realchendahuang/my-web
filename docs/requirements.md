# 陈大红 · 个人作品集博客站 —— 需求文档

> 状态：**定稿 v1.0**（技术栈、内容维护、部署流水线均已决策）
> 最后更新：2026-12-12

## 0. 决策速览

| 维度 | 结论 |
| --- | --- |
| 框架 | Astro（官方栈：`astro` + `@astrojs/mdx` + `@astrojs/sitemap` + `@astrojs/rss` + Tailwind） |
| 模板 | **不用第三方主题**，自建轻量骨架（理由见 8.3–8.4） |
| 双语 | Astro 原生 i18n 路由，`/` = 中文，`/en` = 英文；摘要双语、正文中文为主 |
| 内容维护 | Git + Markdown 为唯一真实来源；预留 Pages CMS 升级路径（见 8.5） |
| 评论 | giscus（需仓库公开，见 4.3） |
| 统计 | Cloudflare Web Analytics |
| 托管 | Cloudflare Pages，Git 自动构建，项目名 `dahong-portfolio` |
| 上线 | 本地跑通 + 验收（8.9）→ 推 GitHub → Pages 自动部署 |

## 1. 项目定位

一个以**作品展示为核心、博客文章为延展**的个人站点，用来沉淀长期内容资产、对外呈现个人能力。

- 不是商业化产品，不追求转化漏斗
- 以「耐看、可长期维护、加载快」为第一优先级，视觉冲击力次之
- 内容规模预期：几十个项目、几十篇长文，增长缓慢

## 2. 身份与语言

| 项 | 决策 |
| --- | --- |
| 站点身份 | 陈大红（新网名，区别于既有 chendahuang.top 的「陈大黄」） |
| 语言 | 中英双语 |
| 双语粒度 | 完整中文内容 + 英文摘要（列表卡片与简介英文化，详情正文中文为主） |
| 默认语言 | 中文（`/`），英文在 `/en` 下 |

## 3. 内容板块与路由

| 板块 | 路由 | 说明 |
| --- | --- | --- |
| 首页 | `/` · `/en` | Hero + 精选作品 + 最新文章 |
| 作品集 | `/projects` | 卡片网格，按**作品类型**筛选（见 4.1） |
| 作品详情 | `/projects/[slug]` | 每项独立页面：大图、背景、挑战、方案、结果、技术栈、外链 |
| 博客 | `/blog` | 文章列表 |
| 文章详情 | `/blog/[slug]` | 正文 + 标签 + 阅读时长 |
| 标签 | `/tags/[tag]` | 按标签聚合 |
| 归档 | `/archive` | 按年份聚合 |
| 关于我 | `/about` | 介绍、技能、经历时间线、公开联系渠道 |
| RSS | `/rss.xml` | 全站文章订阅 |
| Sitemap | `/sitemap-index.xml` | 供搜索引擎 |

## 4. 关键功能需求

### 4.1 作品集
- 每个作品一个独立详情页（已确认）
- 卡片字段：封面图、标题、一句话简介、技术栈标签、外链（GitHub / 线上地址）
- 列表**按作品类型筛选**（如 Web 应用 / CLI 工具 / AI Agent），技术栈标签仅展示不参与筛选
- 首页展示 3–6 个「精选」（数据里用 `featured` 字段控制）
- 站内搜索：**不做**（内容量小时由导航与标签承担；内容增长后再评估）

### 4.2 博客
- 标签页、年份归档、RSS（已确认）
- 阅读时长、发布日期、更新日期
- 文章 Markdown/MDX 编写，支持代码高亮、图片

### 4.3 评论
- **giscus**，仓库转公开后接入，评论落 GitHub Discussions
- 文章页底部挂载，作品详情页可选

### 4.4 其他
- 暗色模式：跟随系统 + 手动切换
- 访客统计：Cloudflare Web Analytics（无 cookie）
- 联系方式：仅公开渠道（GitHub、Email、X），不公开手机号/住址

## 5. 示例数据

上线初期填充**虚构示范项目**（不存在的项目名 + 本地生成的占位封面图），技术栈写真实擅长方向；上线后逐条替换为真实项目。占位图为本地生成的抽象渐变/网格图，随仓库一起部署，不依赖外部图床。

## 6. 部署

| 项 | 决策 |
| --- | --- |
| 托管 | Cloudflare Pages |
| 项目名 | `dahong-portfolio` → `dahong-portfolio.pages.dev` |
| 域名 | 首期用 `*.pages.dev`，后续再绑自有域名 |
| 仓库 | `realchendahuang/my-web`（需转公开以支持 giscus） |
| 上线节奏 | 本地跑通 + 截图确认后，再推 GitHub 自动部署 |
| 与旧站关系 | 与 `chendahuang.top` 完全独立，互不链接、不迁移内容 |

## 7. 非目标（明确不做）

- 不做自建管理后台 / 数据库
- 不做用户账号体系
- 不做国际化之外的区域化内容
- 不引入广告、付费墙

## 8. 技术栈与模板选型（调研结论，2026-12-12）

### 8.1 调研前提

硬性需求四项：**作品集为核心 + Astro + 中英双语并存（`/` 中文、`/en` 英文）+ 独立 projects 板块**。

调研结论：**严格四项全中的开箱即用模板，目前不存在。** 现实路径只有「选基底 + 自己补第二语言」。

### 8.2 候选对比

| 模板 | Stars | License | 最近提交 | projects 板块 | 双语 |
| --- | --- | --- | --- | --- | --- |
| [hansmartensdev/Astro-Rocket](https://github.com/hansmartensdev/Astro-Rocket) | 127 | MIT | 2026-12-12 | **内置且最完整**：一项目一文件、详情页、`category`/`featured`/`order`/`gallery`/`cover` | 单语言设计，仅 en/es/fr 词条，**无 zh**，双路由需重写其 i18n 层 |
| [JustGoodUI/dante-astro-theme](https://github.com/JustGoodUI/dante-astro-theme) | 526 | **GPL-3.0** | 2026-12-08 | 内置 collections `{blog, pages, projects}` | **无任何 i18n**，需从零接入 |
| [dodolalorc/astro-navfolio](https://github.com/dodolalorc/astro-navfolio) | 129 | MIT | 2026-11-09 | 内置（项目入口 + 项目文档两层） | 中文原生但**只是单语言 UI 切换**，非双语并存 |

### 8.3 三条路线的取舍

- **Astro-Rocket 作基底**：projects 数据模型与我们 4.1 的字段几乎重合，省最多功夫；代价是要改它的 i18n 抽象（`locales.mjs` 是路由/hreflang/sitemap 的唯一来源，且内置 UI 词条无中文），属于「跟别人架构打架」，后期维护成本高。
- **Dante 作基底**：代码最干净易改，但完全无 i18n，双语要自己从零搭；且 **GPL-3.0 是 copyleft**，二次分发的衍生作品须沿用 GPL。
- **Navfolio 作基底**：MIT、中文原生、内置 projects；但「中文」只是单语言 UI 配置，做不了 `/` 与 `/en` 并存；且构建依赖 bun + pagefind，Cloudflare Pages 上的 bun 可用性未核实。

### 8.4 推荐路线：Astro 自建轻量骨架

用 Astro 官方栈（`astro` + `@astrojs/mdx` + `@astrojs/sitemap` + `@astrojs/rss` + Tailwind）自己搭：

- **双语**用 Astro 原生 `i18n` 路由（`defaultLocale: 'zh'`、`locales: ['zh','en']`、`prefixDefaultLocale: false`）→ 天然满足 `/` 中文、`/en` 英文。（实现时用 `zh` 作 locale 标识、`hreflang` 输出 `zh-CN`，两者分离更灵活。）
- **projects 与 blog** 各用一个 content collection，字段直接按 4.1 定义，`type` 字段承担「按作品类型筛选」，`featured` 承担首页精选。
- **不引入任何第三方主题的架构**，页面数量在十几个量级，全部代码自己可读。

理由：需求里「耐看、可长期维护」是第一优先级，而模板的真正成本不在首次搭起来，在**每次想改东西都要先读懂别人的抽象层**。本项目的双语策略（中文全文 + 英文摘要）本身也不标准，任何模板的 i18n 假设都对不上。自建的代价是我这边多写十几个文件，用户侧零成本。

设计参考可看 Dante / Astro-Rocket 的视觉，但不复制其代码（GPL 路线直接排除）。

### 8.5 内容维护方式（定稿）：Git + Markdown 为唯一真实来源

- **内容来源**：仓库内 `src/content/projects/*.md`、`src/content/blog/*.md`，一条内容一个文件，frontmatter 即 4.1 / 4.2 定义的字段。
- **发布路径**：本地编辑器改文件 → `git push` → Cloudflare Pages 自动构建上线。发布即 commit，天然带版本历史与回滚能力。
- **首期不接 CMS**：内容量只有几十条，且站主本人是开发者；引入 CMS 等于多加一层鉴权、OAuth 与字段配置同步的维护面，与「可长期维护」优先级相背。
- **预留升级路径**：将来若要手机端编辑或非开发者协作，接 **Pages CMS**（托管版免费，通过 GitHub App 授权，在仓库放一个 `.pages.yml` 声明可编辑字段，**不需要自建 OAuth 服务器**，支持 Markdown / YAML / JSON / 媒体）。我们的 content collection 目录结构天然可映射，届时只加一个配置文件，内容文件不用改。
- **排除 Decap CMS**：其 GitHub backend 默认依赖 `api.netlify.com` 的 OAuth 代理，自建代理需额外部署与长期维护，与「不自建服务」的非目标冲突。
- **排除 Notion 内容源 / D1 自建后台**：前者需同步层与额外 API 依赖、构建期不稳定；后者与 7 非目标冲突。

### 8.6 双语内容模型（定稿）

单文件承载双语，避免双目录漂移：

```
src/content/projects/<slug>.md
  frontmatter: title / titleEn / summary / summaryEn
               type / tech / featured / order / cover / links / date
  body: 中文正文
```

- `/` 与 `/projects/[slug]` 读 `title`、`summary`、`body`
- `/en` 与 `/en/projects/[slug]` 读 `titleEn`、`summaryEn`，正文默认回退中文正文并在页面上标注语言
- 未来若要写英文全文，新增 `<slug>.en.md` 覆盖英文正文，路由优先取它、缺失则回退 —— 不需要改任何页面代码

### 8.7 部署流水线（定稿）

| 项 | 决策 |
| --- | --- |
| 构建方式 | Cloudflare Pages **连接 GitHub 仓库**自动构建；`wrangler` 手动直传仅作应急 |
| 构建命令 | `npm ci && npm run build` |
| 输出目录 | `dist` |
| Node 版本 | 22（用 `.nvmrc` 固定，不使用 bun） |
| 生产分支 | `main` |
| 预览环境 | 每个 PR / 非 `main` 分支生成独立预览 URL；合入 `main` 后更新生产 |
| 构建次数 | 免费额度充裕（500 次/月），个人站远用不完 |
| 图片 | 全部随仓库部署，不引入 R2 / 外部图床 |
| 访客统计 | Cloudflare Web Analytics，在 Dashboard 开启，代码里只放 beacon 片段 |
| 自定义域名 | 首期不绑；后续在 Dashboard 添加（当前 API Token 无 DNS 权限，需换 token 或用网页操作） |
| 回滚 | Pages 保留历史部署，Dashboard 可一键回滚到任一版本 |

**一次性人工前置动作**（执行状态，2026-12-12）：

1. ✅ `realchendahuang/my-web` 已由 private 转 **public**（已扫全仓 66 个跟踪文件与提交历史，无密钥/`.env`/私钥泄漏）
2. ✅ 仓库已开启 Discussions，`Announcements` 分类已存在（`DIC_kwDOWQWExM4DNRon`）
3. ⬜ **安装 giscus GitHub App 并授权该仓库** —— 需站主本人在浏览器完成 OAuth 授权，CLI/API token 无法代做
4. ✅ `data-repo-id`（`R_kgDOWQWExA`）/ `data-category-id` 已填入 `src/config/site.ts` 并上线

> 未装 App 时的运行时表现：giscus 客户端脚本与 widget 均加载成功（200），但 `/api/discussions` 返回 404，评论区显示「giscus is not installed on this repository」。装完 App 后无需改代码即自动生效。
>
> 安装入口：<https://github.com/apps/giscus/installations/new> → 选择 `realchendahuang/my-web` → Install。

### 8.8 工程结构（预期）

```
my-web/
├── astro.config.mjs        # i18n 路由、sitemap 集成、mdx
├── package.json
├── .nvmrc                  # 22
├── .gitignore
├── public/                 # 占位封面图、favicon、robots.txt
└── src/
    ├── content.config.ts   # projects / blog 的 zod schema
    ├── content/
    │   ├── projects/
    │   └── blog/
    ├── i18n/               # 词条字典 + 路由辅助
    ├── components/         # ProjectCard、PostCard、ThemeToggle、LangSwitch…
    ├── layouts/
    ├── pages/              # 中文路由（无前缀）
    │   └── en/             # 英文路由
    └── styles/
```

### 8.9 验收标准（本地跑通的定义）

- `npm run build` 零错误、零 broken link
- `/`、`/projects`、`/projects/[slug]`、`/blog`、`/blog/[slug]`、`/tags/[tag]`、`/archive`、`/about` 及对应 `/en` 路由全部可达
- hreflang / canonical 正确指向互为翻译的页面
- 暗色模式跟随系统 + 手动切换可持久化，首屏无闪白
- `/rss.xml` 与 `/sitemap-index.xml` 通过 W3C / 官方校验
- Lighthouse 移动端：Performance ≥ 95、Accessibility ≥ 95、CLS ≈ 0
- Cloudflare Pages 首次部署成功，`*.pages.dev` 可访问

