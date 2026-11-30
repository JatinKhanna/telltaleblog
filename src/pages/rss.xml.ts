import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts } from '../lib/posts';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.title,
      description: p.dek,
      pubDate: p.date,
      link: p.href,
      categories: [p.kind, ...p.tags],
    })),
    customData: '<language>en-in</language>',
  });
}
