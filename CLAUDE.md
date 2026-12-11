# CLAUDE.md

Guidance for working in this repository.

## Project Overview

Personal portfolio website featuring a single-page scroll layout, dedicated `/resume` print view, and markdown-based blog. Built with React + Vite and deployed to GitHub Pages.

## Development Commands

```bash
npm install     # Install dependencies
npm start       # Dev server on http://localhost:3000
npm run build   # Build production bundle to build/
npm run preview # Preview production build
npm run deploy  # Build and push build/ to gh-pages branch
```

## Architecture

- **React 18.3.1** + **Vite 7.1.12** + **React Router v5 (`HashRouter`)**
- **Routes in `src/App.js`:**
  - `/` — `ScrollProgress`, `ScrollIndicator`, `ScrollPortfolio`
  - `/blog` — lazy-loaded `BlogList`
  - `/blog/:slug` — lazy-loaded `BlogPost`
  - `/resume` — lazy-loaded `Resume`
  - `*` — `NotFound` fallback
- **Shared Profile Data (`src/data/profile.js`):** Single source of truth for personal info, skills, experience, and education rendered in both `ScrollPortfolio.jsx` and `Resume.jsx`.
- **Blog System (`src/utils/blogPosts.js`):** Imports `.md` files from `src/posts/` via Vite `?raw`, parses YAML frontmatter directly without `gray-matter`/`Buffer`, formats `YYYY-MM-DD` dates as local calendar dates via `formatPostDate`, and renders markdown with `react-markdown` + `remark-gfm`.
- **Styling (`src/App.css`, `src/components/Resume.css`):** Pure custom CSS (no Bootstrap dependency), dark theme (`#1a1a1a` background, `#e0e0e0` text, `#6fb3ff` accent), `:focus-visible` keyboard outlines, and `prefers-reduced-motion` support.
- **SEO & PWA (`index.html`, `public/`):** Includes Open Graph, Twitter Card, JSON-LD `Person` schema, `manifest.json`, `robots.txt`, `sitemap.xml`, and `public/og-image.jpg`.

## Deployment

- **Manual deploy:** `npm run deploy` builds to `build/` and pushes to `gh-pages`.
- **GitHub Actions:** `.github/workflows/deploy.yml` builds and deploys `master` on push when GitHub Pages is configured to use GitHub Actions as its source.
