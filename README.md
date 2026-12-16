# Giridhar Reddy Challa — Portfolio

A personal developer portfolio built with React and Vite. Includes a responsive home page, three permanent project case studies, a live-app directory, persistent dark/light themes, project filters, and accessible contact actions. Production pages are prerendered to HTML, then hydrated by React.

## Quick start on Windows

Use Node.js 24 and PowerShell in this folder:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. For the real production output:

```powershell
npm run build
npm run check
npm test
npm run preview
```

`npm run preview` serves `dist/`. Do not open the HTML files directly from Explorer: assets use normal website URLs.

## Updating the content

Edit **`src/data/site.js`** for profile facts, email, social links, project summaries, technologies, case studies, and the canonical website origin. Most content updates need no component changes.

- Add case studies to the `projects` array with a unique `slug`.
- Maintain browser-app URLs, stack, and hosting notes in `liveApps`.
- Add the matching image to `public/projects/`.
- Include the required fields used by the existing project entries.
- Project counts, categories, case-study routes, and sitemap entries update from the project data automatically.
- Run the build, checks, and browser review before publishing.

Detailed instructions are in [docs/MAINTENANCE.md](docs/MAINTENANCE.md).

## Structure

```text
src/data/site.js          Profile and project content
src/App.jsx              Pages and interface behavior
src/components/Icon.jsx  Small SVG icon set
src/style.css            Theme tokens and responsive styles
src/entry-server.jsx     Build-time React rendering
scripts/build.mjs        Client build, HTML generation, CSP, metadata, sitemap
scripts/check.mjs        Page, link, anchor, CSP, a11y, and asset checks
tests/portfolio.test.mjs Unit and prerendered output tests
public/projects/         Project imagery
public/theme.js          Small theme initializer, runs before paint
.github/workflows/ci.yml Build and formatting checks on pushes and PRs
.openai/hosting.json     Existing Sites deployment identity
```

## Production pages

- `/`
- `/links/`
- `/projects/cpms/`
- `/projects/smartgov/`
- `/projects/remotefs/`
- `/404.html`

Each page has a unique title, description, canonical URL, strict Content Security Policy meta tag, referrer policy, and social preview metadata. `robots.txt` and `sitemap.xml` are generated from the configured origin. Fonts are self-hosted; there are no Google Fonts requests, analytics, trackers, or third-party form processors. The only saved visitor preference is the theme in localStorage.

## Validation

```powershell
npm run format:check
npm run build
npm run check
npm test
```

The checker and test suite verify prerendered content, a single H1, non-skipped heading hierarchy, unique element IDs, skip links and landmarks, explicit button types and external link `rel` attributes, CSP and referrer metadata, canonical metadata, internal links and anchors, font assets, and project identifiers. GitHub Actions runs these checks on Node.js 24 (`npm ci --ignore-scripts`). Browser interaction and responsive visual review remain part of publishing.

## Hosting and source privacy

The website and source repository have independent access settings. The website is intended to be public; its GitHub source repository is private.

GitHub Actions validates code. It does **not** automatically deploy the Site. The existing Sites project has its own source remote and publication workflow. A GitHub push alone does not update the live website. Build `dist/` and publish the matching version through Sites after changing content.

The output is also portable to a static host that serves directory `index.html` files. Build command: `npm run build`. Output directory: `dist`. Runtime backend, database credentials, and API keys are not required.

## Content and asset integrity

Project descriptions are grounded in the owner's GitHub profile and published READMEs. This portfolio does not claim professional employment, production adoption, expert proficiency, or freshly measured test statistics for the featured projects.

- CPMS imagery is a real capture of the local browser-only sample workspace. Its accounts and opportunities are fictional sample data. The authenticated MySQL portal is a separate execution mode.
- SmartGovAI imagery is a real capture of the owner-supplied Render application in Telugu. RemoteFS uses an original architecture diagram.
- SmartGovAI is identified as an independent academic prototype with optional online AI features.
- RemoteFS describes the published Java CLI/RMI project, without importing unpublished local GUI features.
- Third-party font licensing is preserved in `public/inter-license.txt`.

See [docs/DESIGN.md](docs/DESIGN.md) for research sources and [docs/CONTENT-SOURCES.md](docs/CONTENT-SOURCES.md) for content evidence.
