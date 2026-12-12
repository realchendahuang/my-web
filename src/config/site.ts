export const site = {
  name: '陈大红',
  nameEn: 'Chen Dahong',
  title: '陈大红 · 作品与笔记',
  titleEn: 'Chen Dahong · Work and Notes',
  description: '作品集与长期写作。',
  descriptionEn: 'A portfolio and long-form writing.',
  url: 'https://dahong-portfolio.pages.dev',
  author: '陈大红',
  email: 'hi@example.com',
  socials: {
    github: 'https://github.com/realchendahuang',
    x: 'https://x.com/',
  },
  giscus: {
    repo: 'realchendahuang/my-web',
    repoId: 'R_kgDOWQWExA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWQWExM4DNRon',
  },
  /**
   * Cloudflare Web Analytics。在 Cloudflare Dashboard → Web Analytics 添加站点后
   * 拿到 beacon token（形如 abcdef...），填到这里即可；留空则不发请求。
   */
  analytics: {
    cfBeaconToken: '' as string,
  },
} as const;

export type Lang = 'zh' | 'en';
