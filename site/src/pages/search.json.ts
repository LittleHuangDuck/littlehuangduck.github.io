import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts, plainText } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const index = posts.map((post) => ({
    title: post.data.title,
    url: `/blog/${post.id}/`,
    description: post.data.description,
    tags: post.data.tags,
    category: post.data.category,
    date: formatDate(post.data.pubDate),
    content: plainText(post.body ?? ''),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
