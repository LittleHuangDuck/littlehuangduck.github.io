export const SITE = {
  title: '小煌鸭',
  subtitle: 'LittleHuangDuck',
  description: '小煌鸭的个人小站：个人介绍、博客与作品集三合一，记录代码、想法和一点点日常。',
  // 一句话标语：暂时用占位文案，想好后直接改这里（或告诉我来改）
  tagline: '写点代码，记点生活，留一点回响。',
  url: 'https://echoes.chat',
  author: '小煌鸭',
  github: 'https://github.com/LittleHuangDuck',
  repo: 'https://github.com/LittleHuangDuck/littlehuangduck.github.io',
  domain: 'echoes.chat',
};

/** 首页打字机轮播文案 */
export const TYPEWRITER_PHRASES = [
  '写点代码，记点生活，留一点回响。',
  '在 echoes.chat 上，慢慢搭自己的小站。',
  '欢迎来留言板和小煌鸭聊聊天。',
];

import { PC_CATEGORIES } from './data/computer';

export interface NavChild {
  href: string;
  label: string;
  icon?: string;
}

export interface NavItem {
  href: string;
  label: string;
  icon?: string;
  children?: NavChild[];
}

export const NAV: NavItem[] = [
  { href: '/', label: '首页' },
  { href: '/blog/', label: '博客' },
  {
    href: '/computer/',
    label: '电脑',
    children: [
      ...PC_CATEGORIES.map((item) => ({
        href: `/computer/${item.slug}/`,
        label: item.name,
        icon: item.icon,
      })),
      { href: '/computer/cheatsheet/', label: '新手速查表', icon: '📋' },
      { href: '/computer/flow/', label: '故障自查', icon: '🧭' },
      { href: '/computer/pitfalls/', label: '避坑专区', icon: '⚠️' },
    ],
  },
  { href: '/projects/', label: '作品集' },
  { href: '/about/', label: '关于我' },
  { href: '/guestbook/', label: '留言板' },
  { href: '/links/', label: '友链' },
];

/**
 * giscus 评论配置（GitHub 账号登录）。
 * 仓库已填好；还需要你在 GitHub 仓库开启 Discussions，并授权 giscus app。
 * 开启后把 Discussions 的分类 ID 填到 categoryId，评论区就会生效。
 */
export const GISCUS = {
  repo: 'LittleHuangDuck/littlehuangduck.github.io',
  repoId: 'R_kgDOWUYdNQ',
  category: 'General',
  categoryId: '',
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '1',
  inputPosition: 'top',
  lang: 'zh-CN',
  theme: 'preferred_color_scheme',
};
