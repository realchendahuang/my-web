import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../config/site';

export const isPublished = (e: { data: { draft: boolean } }) => !e.data.draft;

export async function getProjects() {
  const all = await getCollection('projects', isPublished);
  return all.sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export async function getFeaturedProjects(limit = 3) {
  return (await getProjects()).filter((p) => p.data.featured).slice(0, limit);
}

export async function getPosts() {
  const all = await getCollection('blog', isPublished);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postMinutes(body: string | undefined): number {
  if (!body) return 1;
  // 中文按字计（约 350 字/分钟），英文按词计（约 200 词/分钟）
  const cjk = (body.match(/\p{Script=Han}/g) ?? []).length;
  const words = (body.match(/[a-zA-Z]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 350 + words / 200));
}

export function projectHref(slug: string, lang: Lang) {
  return lang === 'en' ? `/en/projects/${slug}` : `/projects/${slug}`;
}

export function postHref(slug: string, lang: Lang) {
  return lang === 'en' ? `/en/blog/${slug}` : `/blog/${slug}`;
}

export function allTags(posts: CollectionEntry<'blog'>[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const p of posts) {
    for (const t of p.data.tags) map.set(t, (map.get(t) ?? 0) + 1);
  }
  return new Map([...map.entries()].sort((a, b) => b[1] - a[1]));
}

export const projectTypes = ['web-app', 'cli-tool', 'ai-agent', 'library', 'other'] as const;
