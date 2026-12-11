# Personal Portfolio Website

Modern, responsive portfolio website built with React and Vite, featuring a single-page scroll design, printable resume route, markdown-based blog system, and SEO/PWA metadata.

## Live Site

Visit: [hbatta.github.io](https://hbatta.github.io)

## Features

- **Single-Page Scroll Layout** - Smooth scrolling through Home, Experience, and Education sections with floating scroll dots and top scroll progress bar
- **Printable Resume Route** - Dedicated `/#/resume` page sharing data with the homepage and formatted for print-to-PDF
- **Markdown Blog System** - Markdown posts in `src/posts/` parsed with a lightweight zero-dependency frontmatter parser and rendered with `react-markdown` + `remark-gfm`
- **Code Splitting** - Lazy-loaded `/blog`, `/blog/:slug`, and `/resume` routes via `React.lazy` and `Suspense`
- **Dark Mode & Accessibility** - Custom dark CSS theme (`#1a1a1a`), semantic headings, `:focus-visible` outlines, and `prefers-reduced-motion` support
- **SEO & PWA Metadata** - Open Graph, Twitter Card, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and `manifest.json`

## Technology Stack

- **React 18.3.1** & **React Router DOM 5.3.4** (`HashRouter` for GitHub Pages)
- **Vite 7.1.12** for development and production builds
- **react-markdown 10.1.0** + **remark-gfm 4.0.1** for blog rendering
- **GitHub Actions** (`.github/workflows/deploy.yml`) and **gh-pages** for deployment

## Development

```bash
npm install
npm start       # Dev server on http://localhost:3000
npm run build   # Build production bundle to build/
npm run preview # Preview production build
npm run deploy  # Build and push build/ to gh-pages branch
```

## Project Structure

```
src/
├── components/
│   ├── ScrollPortfolio.jsx    # Single-page scroll layout
│   ├── ScrollIndicator.jsx    # Floating navigation dots & blog button
│   ├── ScrollProgress.jsx     # Top scroll progress bar
│   ├── BlogList.jsx           # Blog listing page (lazy)
│   ├── BlogPost.jsx           # Individual blog post page (lazy)
│   ├── Resume.jsx             # Printable resume page (lazy)
│   └── Resume.css             # Resume & @media print styles
├── data/
│   └── profile.js             # Shared profile, skills, experience, and education data
├── posts/                     # Markdown blog posts
├── utils/
│   └── blogPosts.js           # Blog loader, frontmatter parser & local date formatter
├── images/
│   └── displayPicture.jpg     # Profile photo
├── App.js                     # Root component, lazy routes, scroll-to-top & 404 fallback
├── App.css                    # Global styles, dark theme & animations
├── index.js                   # Entry point
└── index.css                  # Base styles
```

## Adding Blog Posts

1. Create a `.md` file in `src/posts/` with `title`, `date`, `description`, and `slug` frontmatter.
2. Import it (`?raw`) and add it to `postFiles` in `src/utils/blogPosts.js`.
