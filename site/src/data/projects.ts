export interface Project {
  title: string;
  description: string;
  tags: string[];
  status: string;
  emoji: string;
  href?: string;
  repo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: '小煌鸭的小站',
    description: '就是你现在看到的这个站点：Astro 驱动，Markdown 写作，记录博客、作品和日常。',
    tags: ['Astro', '博客', 'GitHub Pages'],
    status: '持续更新中',
    emoji: '🦆',
    href: 'https://echoes.chat',
    repo: 'https://github.com/LittleHuangDuck/littlehuangduck.github.io',
    featured: true,
  },
  {
    title: 'LittleHuangDuck Profile README',
    description: 'GitHub 个人主页的自我介绍 README，让主页第一眼就有内容。',
    tags: ['Markdown', 'Profile'],
    status: '已完成',
    emoji: '📝',
    repo: 'https://github.com/LittleHuangDuck/LittleHuangDuck',
    featured: true,
  },
  {
    title: '30 分钟建站挑战',
    description: '从空白 GitHub 账号到在线主页：建仓库、写页面、推送代码、开启 GitHub Pages 的完整记录。',
    tags: ['GitHub', '建站记'],
    status: '已归档',
    emoji: '⏱️',
    href: '/blog/build-log/',
    featured: false,
  },
];

export const friends: { name: string; url: string; description: string; emoji: string }[] = [];
