import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts, plainText } from '../lib/posts';
import { PC_ARTICLES, getCategory } from '../data/computer';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const blogIndex = posts.map((post) => ({
    title: post.data.title,
    url: `/blog/${post.id}/`,
    description: post.data.description,
    tags: post.data.tags,
    category: post.data.category,
    date: formatDate(post.data.pubDate),
    content: plainText(post.body ?? ''),
  }));

  const computerIndex = PC_ARTICLES.map((article) => {
    const cat = getCategory(article.category);
    return {
      title: article.title,
      url: article.href,
      description: article.description,
      tags: article.tags,
      category: `电脑 · ${cat?.name ?? article.category}`,
      date: article.date,
      content: `${article.title} ${article.description} ${cat?.name ?? ''} ${cat?.summary ?? ''} ${cat?.tips.join(' ') ?? ''}`,
    };
  });

  const index = [...blogIndex, ...computerIndex];

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
