import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** 作品类型：用于 /projects 的筛选维度（与需求文档 4.1 一致） */
const projectType = z.enum(['web-app', 'cli-tool', 'ai-agent', 'library', 'other']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    type: projectType,
    tech: z.array(z.string()).default([]),
    cover: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    date: z.coerce.date(),
    links: z
      .object({
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .default({}),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    summaryEn: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['zh', 'en']).default('zh'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
