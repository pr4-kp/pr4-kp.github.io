// Shared site settings (what config.toml used to hold).

export const BLOG = {
  title: "pramana's blog",
  base: '/blog',
  copyright: '© Pramana',
  pageSize: 10,
  menu: [
    { name: 'all posts', url: '/blog/posts/' },
    { name: 'notes', url: '/blog/notes/' },
    { name: 'research', url: '/blog/research/' },
    { name: 'friends', url: '/blog/friends/' },
    { name: 'about', url: '/blog/about/' },
  ],
  social: [{ name: 'GitHub', icon: 'github', url: 'https://github.com/pr4-kp/' }],
};

// Carousel on the blog's front page / about page (was data/carousel.yaml).
export const CAROUSEL = [
  '/img/machine-learning-sl2z/generators-paths-cosets.png',
  '/img/horospheres-project/Length3_Horosphere_2D.jpg',
  '/img/difference-graph-5.png',
  '/img/behrend-construction.png',
  '/img/reduce-rank15.png',
];

/** Hugo's `urlize`, used for tag URLs. */
export function urlize(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]/g, '');
}

/** Hugo's `dateFormat "Jan 2, 2006"`. */
export function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

/** Hugo's `.ReadingTime` (213 words per minute, rounded up). */
export function readingTime(body = '') {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 213));
}
