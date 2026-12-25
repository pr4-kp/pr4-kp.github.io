// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// Old Hugo URLs (everything used to live at the site root) -> new locations.
// Astro writes a small redirect page for each of these.
const redirects = {
  '/posts': '/blog/posts/',
  '/posts/[slug]': '/blog/posts/[slug]',
  '/tags': '/blog/tags/',
  '/tags/[tag]': '/blog/tags/[tag]',
  '/about': '/blog/about/',
  '/about-us': '/blog/about/',
  '/contact': '/blog/about/',
  '/notes': '/blog/notes/',
  '/friends': '/blog/friends/',
  '/now': '/blog/now/',
  '/courses': '/blog/courses/',
  '/research': '/#research',
  '/papers': '/#research',
  '/publications': '/#research',
  '/blog/papers': '/blog/research/',
  '/blog/publications': '/blog/research/',
  '/blog/about-us': '/blog/about/',
  '/blog/contact': '/blog/about/',
};

export default defineConfig({
  site: 'https://pr4-kp.github.io',
  trailingSlash: 'ignore',
  redirects,
  integrations: [mdx(), sitemap()],
  markdown: {
    // Hugo used Chroma with the monokai style.
    shikiConfig: { theme: 'monokai', langAlias: { python3: 'python' } },
  },
});
