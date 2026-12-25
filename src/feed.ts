import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from './posts';
import { BLOG } from './site';

export async function blogFeed(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: BLOG.title,
    description: `Recent content on ${BLOG.title}`,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/posts/${post.id}/`,
    })),
  });
}
