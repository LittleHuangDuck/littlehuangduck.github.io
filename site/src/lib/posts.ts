import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPublishedPosts(): Promise<Post[]> {
  const { getCollection } = await import('astro:content');
  const posts = await getCollection('blog');
  return sortPosts(posts.filter((post) => !post.data.draft));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 估算阅读时长（中文按 300 字/分钟，英文按 200 词/分钟） */
export function readingTime(body: string = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 300 + words / 200));
}

/** 把 Markdown 粗略转成纯文本，供搜索索引与摘要使用 */
export function plainText(markdown: string = '', maxLength = 0): string {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (maxLength > 0 && text.length > maxLength) {
    return `${text.slice(0, maxLength)}…`;
  }
  return text;
}

export function countBy(values: string[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function categoryEmoji(category: string): string {
  const map: Record<string, string> = {
    建站: '🛠️',
    随笔: '✍️',
    公告: '📣',
    技术: '💻',
    生活: '🌿',
  };
  return map[category] ?? '🦆';
}
