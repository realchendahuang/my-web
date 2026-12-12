// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://dahong-portfolio.pages.dev';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      // 中文留在 /，英文在 /en —— 与需求文档 2 一致
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'zh',
        locales: { zh: 'zh-CN', en: 'en' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      // github-dark 的注释色 (#6a737d) 在深底上只有 3.04:1，不满足 WCAG AA；
      // 改用 github-dark-high-contrast，注释对比度提升到达标区间。
      themes: { light: 'github-light', dark: 'github-dark-high-contrast' },
      wrap: true,
    },
  },
});
