import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { getPublishedPosts } from '../lib/posts';
import { PC_ARTICLES, getCategory } from '../data/computer';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();

  const blogItems = posts.map((post) => ({
    title: post.data.title,
    pubDate: post.data.pubDate,
    description: post.data.description,
    link: `/blog/${post.id}/`,
    categories: [post.data.category, ...post.data.tags],
  }));

  const computerItems = PC_ARTICLES.map((article) => ({
    title: article.title,
    pubDate: new Date(`${article.date}T08:00:00+08:00`),
    description: article.description,
    link: article.href,
    categories: ['电脑', getCategory(article.category)?.name ?? article.category, ...article.tags],
  }));

  const items = [...blogItems, ...computerItems].sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime(),
  );

  return rss({
    title: `${SITE.title} · ${SITE.subtitle}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: '<language>zh-CN</language>',
  });
};
