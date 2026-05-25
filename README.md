# francoisvankempen.com

Personal site built with [Astro](https://astro.build).

## Setup

```bash
npm install
npm run dev        # localhost:4321
npm run build      # output to ./dist
npm run preview    # preview the build
```

## Structure

```
src/
  layouts/
    Base.astro       # Site shell — nav, footer, global styles
    Post.astro       # Blog post layout with drop cap, header
  pages/
    index.astro      # Homepage
    writing.astro    # Writing index
    work.astro       # Work / about
    writing/
      why-i-built-a-dsl.astro   # First post (stub — fill it in)
  styles/
    global.css       # Manila typewriter aesthetic
public/
  favicon.svg
```

## Writing a new post

1. Create `src/pages/writing/your-slug.astro`
2. Use the Post layout:

```astro
---
import Post from '../../layouts/Post.astro';
---

<Post
  title="Your title"
  date="April 2026"
  description="One sentence that earns the click."
>
  <p>Your content here...</p>
</Post>
```

3. Add it to the posts array in `src/pages/index.astro` and `src/pages/writing.astro`

## Deployment

Build output is static HTML in `./dist` — deploy anywhere.

**Recommended:** [Cloudflare Pages](https://pages.cloudflare.com) — free, fast, connects directly to GitHub. Point your domain at it and you're done.

1. Push to GitHub
2. Connect repo to Cloudflare Pages
3. Build command: `npm run build`, output: `dist`
4. Add `francoisvankempen.com` as a custom domain

## Fonts

- **Special Elite** — display / headings (typewriter feel)
- **Courier Prime** — body text (readable monospace)
- **IM Fell English** — serif accent (lede text, blockquotes)

All loaded from Google Fonts. If you want to self-host for performance, download and put in `/public/fonts/`.
