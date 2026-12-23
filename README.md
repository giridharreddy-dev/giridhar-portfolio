# Giridhar Reddy Challa — Portfolio

[![Portfolio checks](https://github.com/giridharreddy-dev/giridhar-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/giridharreddy-dev/giridhar-portfolio/actions/workflows/ci.yml)
[![Publish Portfolio to GitHub Pages](https://github.com/giridharreddy-dev/giridhar-portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/giridharreddy-dev/giridhar-portfolio/actions/workflows/pages.yml)

**Live Demo (GitHub Pages):** https://giridharreddy-dev.github.io/giridhar-portfolio/

A personal developer portfolio built with **React and Vite**. Production routes are prerendered to static HTML (`/`, `/links/`, `/resume/`, `/projects/cpms/`, `/projects/smartgov/`, `/projects/remotefs/`, `/projects/algotrace/`, `/404.html`) and deployed directly via GitHub Pages with strict CSP metadata, self-hosted fonts, and persistent light/dark themes.

## Quick Start (Windows / Node.js 24)

```powershell
npm ci
npm run dev
```

For production build & verification:

```powershell
npm run format:check
npm run build
npm run check
npm test
npm run preview
```

> `npm run preview` serves `dist/` (do not open generated HTML directly via `file://`).

## Updating Content & Structure

Edit **`src/data/site.js`** for profile facts, case studies (`projects`), and live app entries (`liveApps`). Routes, counts, categories, `robots.txt`, and `sitemap.xml` regenerate from `src/data/site.js`.

```text
src/data/site.js          Profile and project catalog
src/App.jsx               Pages & UI components
src/entry-server.jsx      Build-time SSR/prerender entry
scripts/build.mjs         Build, CSP meta injection, sitemap/robots
scripts/check.mjs         HTML, links, CSP, accessibility & asset checks
tests/portfolio.test.mjs  Unit and built-bundle assertions
public/                   Static images & early theme.js loader
```

## Documentation

- [Maintenance Walkthrough](docs/MAINTENANCE.md)
- [Hosting Boundaries & Content Integrity](docs/HOSTING_AND_INTEGRITY.md)
- [Content Evidence Sources](docs/CONTENT-SOURCES.md)
- [Design System & Research Sources](docs/DESIGN.md)
- [Browser & Responsive Verification](docs/VERIFICATION.md)
