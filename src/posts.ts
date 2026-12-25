import { getCollection } from 'astro:content';

/**
 * Published posts, newest first. Like `hugo` (without -D), drafts are left out
 * of the production build; `npm run dev` shows them with a DRAFT label.
 */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
