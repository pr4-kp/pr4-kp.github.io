# pr4-kp.github.io

Source for [pr4-kp.github.io](https://pr4-kp.github.io), built with [Astro](https://astro.build).

## Local development

```bash
npm install
npm run dev      # http://localhost:4321, shows drafts too
npm run build    # writes the site to dist/
```

## Writing

- **New post:** add `src/content/posts/<slug>.md` with front matter `title`, `date`, `description`,
  `tags`, `math: true` (for KaTeX) and optionally `draft: true` (hidden from the built site).
- **Theorem boxes** (was the `thmbox` shortcode):

  ```html
  <blockquote class="Theorem">
    <b>Theorem</b><b> (Name)</b><b>.</b>
    Statement, in normal Markdown.
  </blockquote>
  ```

  Classes with styling: `Theorem`, `Lemma`, `Proposition`, `Definition`, `Proof`, `Remark`
  (anything else gets the default green border). Leave out `<b> (Name)</b>` if there is no name.

- **Figures** (was the `figure` shortcode): put images in `public/img/...` and write

  ```html
  <figure class="invert">
    <img src="/img/post/picture.png" width="500" />
    <figcaption>**Figure.** Caption in Markdown, $math$ works.</figcaption>
  </figure>
  ```

  `class="invert"` inverts the image in dark mode.

- **Home page:** edit `src/pages/index.mdx` (Markdown plus components). `<Papers />` shows the list from
  `src/content/pages/research.md` (also used for `/blog/research/`), `<Teaching />` lists the course files,
  and `<CvLink />` links to `public/cv.pdf` once that file exists. In MDX, `{` and `}` start JavaScript,
  so write `\{` and `\}` for literal braces, in math too.
- **Indonesian home page:** `src/pages/id/index.mdx` is the Bahasa Indonesia version, served at `/id/`.
  `<LangSwitch current="en" />` / `<LangSwitch current="id" />` shows the links between the two. When you change
  one page, change the other too.
- **Styles:** the home page uses only `src/styles/home.css` (loaded by `src/layouts/HomeLayout.astro`),
  and course pages use only `src/styles/course.css`. The blog keeps its own styles in `src/styles/`.
- **A new course:** copy `src/content/teaching/math54-2027sp.md` to `src/content/teaching/<slug>.md`;
  it appears at `/<slug>/` and in the Teaching list on the home page. Course files (worksheets etc.)
  go in `public/<slug>/`.

Old Hugo URLs (`/posts/...`, `/about`, `/notes`, `/research`, ...) redirect to their new locations;
see `redirects` in `astro.config.mjs`.
