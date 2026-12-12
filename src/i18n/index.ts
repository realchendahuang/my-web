import type { Lang } from '../config/site';

const dict = {
  nav: {
    home: { zh: '首页', en: 'Home' },
    projects: { zh: '作品', en: 'Projects' },
    blog: { zh: '文章', en: 'Blog' },
    archive: { zh: '归档', en: 'Archive' },
    about: { zh: '关于', en: 'About' },
  },
  ui: {
    featuredProjects: { zh: '精选作品', en: 'Selected Work' },
    latestPosts: { zh: '最近更新', en: 'Latest Posts' },
    allProjects: { zh: '全部作品', en: 'All Projects' },
    allPosts: { zh: '全部文章', en: 'All Posts' },
    viewAll: { zh: '查看全部', en: 'View all' },
    readMore: { zh: '阅读全文', en: 'Read more' },
    tags: { zh: '标签', en: 'Tags' },
    tech: { zh: '技术栈', en: 'Stack' },
    timeline: { zh: '经历', en: 'Timeline' },
    minRead: { zh: '分钟阅读', en: 'min read' },
    updatedOn: { zh: '更新于', en: 'Updated' },
    publishedOn: { zh: '发布于', en: 'Published' },
    noContent: { zh: '这里还没有内容。', en: 'Nothing here yet.' },
    filteredBy: { zh: '筛选中', en: 'Filtered by' },
    all: { zh: '全部', en: 'All' },
    backToProjects: { zh: '返回作品集', en: 'Back to projects' },
    backToBlog: { zh: '返回文章列表', en: 'Back to blog' },
    sourceCode: { zh: '源码', en: 'Source' },
    liveDemo: { zh: '在线访问', en: 'Live demo' },
    comments: { zh: '评论', en: 'Comments' },
    toc: { zh: '目录', en: 'Contents' },
    langNote: {
      zh: '本文为英文摘要，正文为中文。',
      en: 'Chinese body only; this page shows the English summary.',
    },
  },
  types: {
    'web-app': { zh: 'Web 应用', en: 'Web App' },
    'cli-tool': { zh: 'CLI 工具', en: 'CLI Tool' },
    'ai-agent': { zh: 'AI Agent', en: 'AI Agent' },
    library: { zh: '库', en: 'Library' },
    other: { zh: '其他', en: 'Other' },
  },
  months: {
    zh: ['年', '月', '日'],
    en: [],
  },
} as const;

export function t<K extends keyof typeof dict>(section: K, lang: Lang) {
  return dict[section];
}

export function tr(key: string, lang: Lang): string {
  const parts = key.split('.');
  let node: any = dict;
  for (const p of parts) node = node?.[p];
  return node?.[lang] ?? key;
}

export const typeLabel = (type: string, lang: Lang) =>
  (dict.types as any)[type]?.[lang] ?? type;

/** 中英路径互转：'/' <-> '/en'，'/projects/a' <-> '/en/projects/a' */
export function altPath(path: string, lang: Lang): string {
  const stripped = path.replace(/\/en(?=\/|$)/, '');
  const base = stripped === '' || stripped === '/' ? '/' : stripped;
  if (lang === 'en') return base === '/' ? '/en' : `/en${base}`;
  return base;
}

export function formatDate(date: Date, lang: Lang): string {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return lang === 'zh' ? `${y} 年 ${m} 月 ${d} 日` : `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][date.getMonth()]} ${y}`;
}
