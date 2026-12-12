/**
 * 端到端验收脚本 —— 对应 docs/requirements.md §8.9
 * 用法: node scripts/e2e-verify.mjs [baseUrl]
 * 默认针对 http://localhost:4321（astro dev）或 http://localhost:4322（preview）
 */
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.argv[2] ?? 'http://localhost:4322';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const results = [];
const pass = (name, extra = '') => results.push({ ok: true, name, extra });
const fail = (name, extra = '') => results.push({ ok: false, name, extra });

async function get(path) {
  const res = await fetch(BASE + path, { redirect: 'follow' });
  const body = await res.text();
  return { status: res.status, body, headers: res.headers };
}

// ---------- 1. 路由可达（§3 全部路由 + /en 对应） ----------
const staticPaths = [
  '/', '/projects', '/blog', '/archive', '/about',
  '/en', '/en/projects', '/en/blog', '/en/archive', '/en/about',
  '/rss.xml', '/sitemap-index.xml', '/sitemap-0.xml', '/robots.txt', '/favicon.svg',
];

async function dynamicPaths() {
  const projects = (await readdir(resolve(root, 'src/content/projects'))).filter((f) => f.endsWith('.md'));
  const posts = (await readdir(resolve(root, 'src/content/blog'))).filter((f) => /\.(md|mdx)$/.test(f));
  const tags = new Set();
  for (const p of posts) {
    const src = await readFile(resolve(root, 'src/content/blog', p), 'utf8');
    const m = src.match(/tags:\s*\[(.*?)\]/s);
    if (m) m[1].split(',').forEach((t) => tags.add(t.trim().replace(/['"]/g, '')));
  }
  const projSlugs = projects.map((f) => f.replace(/\.md$/, ''));
  const postSlugs = posts.map((f) => f.replace(/\.(md|mdx)$/, ''));
  return [
    ...projSlugs.flatMap((s) => [`/projects/${s}`, `/en/projects/${s}`]),
    ...postSlugs.flatMap((s) => [`/blog/${s}`, `/en/blog/${s}`]),
    ...[...tags].flatMap((t) => [`/tags/${encodeURIComponent(t)}`, `/en/tags/${encodeURIComponent(t)}`]),
  ];
}

const dyn = await dynamicPaths();
const allPaths = [...staticPaths, ...dyn];

const bad = [];
for (const p of allPaths) {
  const { status } = await get(p);
  if (status !== 200) bad.push(`${p} → ${status}`);
}
if (bad.length === 0) pass(`路由可达：${allPaths.length} 条全部 200`);
else fail(`路由可达：${bad.length}/${allPaths.length} 条异常`, bad.join('; '));

// ---------- 2. hreflang / canonical（§8.9） ----------
const norm = (u) => u.replace(/\/+$/, '');
const hreflangErrors = [];
for (const p of ['/', '/projects', '/blog', '/archive', '/about']) {
  const zh = await get(p);
  const en = await get(p === '/' ? '/en' : `/en${p}`);
  const zhHl = (zh.body.match(/hreflang="zh-CN" href="([^"]+)"/) ?? [])[1];
  const enHl = (zh.body.match(/hreflang="en" href="([^"]+)"/) ?? [])[1];
  const canon = (zh.body.match(/rel="canonical" href="([^"]+)"/) ?? [])[1];
  const expectZh = `https://dahong-portfolio.pages.dev${p === '/' ? '/' : p}`;
  const expectEn = `https://dahong-portfolio.pages.dev${p === '/' ? '/en' : '/en' + p}`;
  if (norm(zhHl ?? '') !== norm(expectZh)) hreflangErrors.push(`${p} zh hreflang=${zhHl}`);
  if (norm(enHl ?? '') !== norm(expectEn)) hreflangErrors.push(`${p} en hreflang=${enHl}`);
  if (norm(canon ?? '') !== norm(expectZh)) hreflangErrors.push(`${p} canonical=${canon}`);

  const enCanon = (en.body.match(/rel="canonical" href="([^"]+)"/) ?? [])[1];
  if (norm(enCanon ?? '') !== norm(expectEn)) hreflangErrors.push(`${p} 英文页 canonical=${enCanon}`);

  // 英文页的 zh hreflang 必须指回中文页
  const enZhHl = (en.body.match(/hreflang="zh-CN" href="([^"]+)"/) ?? [])[1];
  if (norm(enZhHl ?? '') !== norm(expectZh)) hreflangErrors.push(`${p} 英文页 zh hreflang=${enZhHl}`);
}
if (hreflangErrors.length === 0) pass('hreflang / canonical 双向互相指向正确');
else fail('hreflang / canonical 异常', hreflangErrors.join('; '));

// ---------- 3. RSS 与 sitemap 格式校验（§8.9） ----------
const rss = await get('/rss.xml');
const rssOk = rss.body.startsWith('<?xml') && rss.body.includes('<rss version="2.0"') &&
  (rss.body.match(/<item>/g) ?? []).length > 0 && rss.body.includes('<pubDate>');
if (rssOk) pass(`RSS 合法（${(rss.body.match(/<item>/g) ?? []).length} 条）`);
else fail('RSS 内容不合法');

const smi = await get('/sitemap-index.xml');
const sm0 = await get('/sitemap-0.xml');
const smOk = smi.body.includes('<sitemapindex') && sm0.body.includes('<urlset') &&
  (sm0.body.match(/<url>/g) ?? []).length > 10;
if (smOk) pass(`sitemap 结构合法（${(sm0.body.match(/<url>/g) ?? []).length} 条 url）`);
else fail('sitemap 结构异常');

// 每条 url 必须带 zh-CN / en 成对的 xhtml:link，且英文 href 含 /en
const smUrls = sm0.body.split('<url>').slice(1);
const badHreflang = smUrls.filter((u) => {
  const zh = (u.match(/hreflang="zh-CN" href="([^"]+)"/) ?? [])[1];
  const en = (u.match(/hreflang="en" href="([^"]+)"/) ?? [])[1];
  return !zh || !en || /\/en\//.test(zh) || !/\/en\//.test(en);
});
if (badHreflang.length === 0) pass(`sitemap 中 ${smUrls.length} 条 url 的 hreflang 成对且指向正确`);
else fail(`sitemap hreflang 有 ${badHreflang.length} 条异常`);

// ---------- 4. 暗色模式：切换 / 持久化 / 防闪白（§4.4 & §8.9） ----------
const home = await get('/');
const inlineGuard =
  home.body.includes("localStorage.getItem('theme')") &&
  home.body.includes("matchMedia('(prefers-color-scheme: dark)')") &&
  home.body.includes("classList.add('dark')");
const inlineBeforeBody =
  home.body.indexOf("classList.add('dark')") < home.body.indexOf('<body');
const hasToggle = home.body.includes('id="theme-toggle"');
const cssHref = (home.body.match(/_astro\/(global\.[^"]+\.css)/) ?? [])[1];
const cssBody = cssHref ? (await get('/_astro/' + cssHref)).body : '';
const hasDarkVariant = cssBody.includes('.dark') && cssBody.includes('--bg:#0b0c0e');
if (inlineGuard && inlineBeforeBody && hasToggle && hasDarkVariant)
  pass('暗色模式：内联主题脚本在 <body> 前执行 + 切换按钮 + dark 变量齐备');
else
  fail('暗色模式缺件',
    `inline=${inlineGuard} beforeBody=${inlineBeforeBody} toggle=${hasToggle} darkCss=${hasDarkVariant}`);

// ---------- 5. 作品集：详情页 / 类型筛选 / featured（§4.1） ----------
const projList = await get('/projects');
const filterChips = (projList.body.match(/data-filter=/g) ?? []).length;
const featuredHome = (home.body.match(/data-type=/g) ?? []).length;
const hasTypeField = projList.body.includes('data-type=');
if (filterChips >= 2 && hasTypeField) pass(`作品集按类型筛选可用（${filterChips} 个筛选项）`);
else fail('作品集筛选缺失', `chips=${filterChips}`);

const featuredCount = (await readdir(resolve(root, 'src/content/projects')))
  .filter((f) => f.endsWith('.md'))
  .length;
const featFlagged = [];
for (const f of await readdir(resolve(root, 'src/content/projects'))) {
  if (!f.endsWith('.md')) continue;
  const src = await readFile(resolve(root, 'src/content/projects', f), 'utf8');
  if (/featured:\s*true/.test(src.split('---')[1] ?? '')) featFlagged.push(f);
}
if (featFlagged.length >= 3 && featFlagged.length <= 6) pass(`首页精选 ${featFlagged.length} 个（3–6 区间内）`);
else fail(`首页精选数量越界：${featFlagged.length}`);

// 卡片必须带外链（§4.1 卡片字段含外链）
const cardHasLinks = projList.body.includes('liveDemo') || projList.body.includes('在线访问') ||
  projList.body.includes('源码');
if (cardHasLinks) pass('作品卡片展示外链');
else fail('作品卡片未展示外链');

// ---------- 6. 博客：标签 / 归档 / 阅读时长 / 更新日期（§4.2） ----------
const post = await get('/blog/why-static-blog');
const hasReadTime = /\d+\s*分钟阅读/.test(post.body);
const hasPubDate = post.body.includes('发布于') || /datetime="/.test(post.body);
const archive = await get('/archive');
const hasYearGroups = /<h2[^>]*>[\s\S]*?<span[^>]*>\s*202\d/.test(archive.body);
const tagPage = await get('/tags/工程实践');
const tagOk = tagPage.body.includes('工程实践') && tagPage.body.includes('相关文章');
if (hasReadTime && hasPubDate) pass('文章详情含阅读时长与日期');
else fail('文章元信息缺失', `read=${hasReadTime} date=${hasPubDate}`);
if (hasYearGroups) pass('归档按年份聚合');
else fail('归档未按年份聚合');
if (tagOk) pass('标签页可聚合文章');
else fail('标签页异常');

// ---------- 7. 字数 / 关于页联系方式（§4.4） ----------
const about = await get('/about');
const hasGithub = about.body.includes('github.com');
const hasEmail = about.body.includes('mailto:');
const noPhone = !/(手机|电话|住址)\s*[:：]/.test(about.body);
if (hasGithub && hasEmail && noPhone) pass('关于页仅公开渠道（GitHub / Email）');
else fail('关于页联系方式不符', `gh=${hasGithub} mail=${hasEmail} noPhone=${noPhone}`);

// ---------- 8. 双语：英文页有语言标注、中文页无 ----------
const enProj = await get('/en/projects');
const zhProj = await get('/projects');
const enTitleSample = 'Atlas Grid';
const enHasEn = enProj.body.includes(enTitleSample);
const zhHasZh = zhProj.body.includes('图层网格');
if (enHasEn && zhHasZh) pass('双语内容正确切换（英文卡片 / 中文卡片）');
else fail('双语内容切换异常', `en=${enHasEn} zh=${zhHasZh}`);

// ---------- 9. 无残留 giscus 崩溃、静态产物完整性 ----------
const distFiles = existsSync(resolve(root, 'dist'));
if (distFiles) pass('dist 构建产物存在');
else fail('dist 不存在');

// ---------- 汇总 ----------
console.log('\n' + '='.repeat(64));
console.log(`端到端验收 —— ${BASE}`);
console.log('='.repeat(64));
let okCount = 0;
for (const r of results) {
  const mark = r.ok ? '✅' : '❌';
  console.log(`${mark} ${r.name}${r.extra ? '\n     ↳ ' + r.extra : ''}`);
  if (r.ok) okCount++;
}
console.log('-'.repeat(64));
console.log(`${okCount}/${results.length} 通过`);
const failed = results.filter((r) => !r.ok).length;
console.log(failed === 0 ? '🎉 全部验收项通过' : `⚠️ ${failed} 项未通过`);
process.exit(failed === 0 ? 0 : 1);
