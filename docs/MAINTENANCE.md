# Maintaining this portfolio

## Routine content updates

1. Edit `src/data/site.js`.
2. Check factual statements against your implementation and its README.
3. Add or replace project images in `public/projects/`. Use images that show sample data when publishing.
4. Run `npm run format`, `npm run build`, `npm run check`, and `npm test`.
5. Start `npm run preview`. Review the home page and changed case studies on a narrow phone and a desktop.
6. Push the reviewed source to the private GitHub repository.
7. Publish the matching build through the existing Sites project. GitHub CI does not deploy automatically.

## Adding a project

Copy an existing entry in the `projects` array. Set a unique slug and fill in its title, category, summary, stack, source URL, image, overview, implementation, features, architecture, technical decisions, scope, and setup steps. The build discovers project routes from this array and generates the corresponding HTML pages and sitemap entries.

Project counts and filter categories are derived automatically from the project data. Keep the project selection small enough to review quickly; the GitHub profile can hold the wider archive.

## Changing the domain

Change `profile.origin` to the final HTTPS origin without a trailing slash. Rebuild so canonical URLs, sitemap entries, and social-image URLs agree. Domain registration and DNS configuration are separate operations. Do not point to a domain you do not control.

## Dependency updates

Use the lockfile for reproducible installs. Review dependency updates rather than accepting major changes automatically. Stop the local preview server before `npm ci` on Windows: native Vite/Rolldown files can be locked while a server is running.

After an update, rerun formatting, build/link checks, and browser review. Keep Node.js and the GitHub Actions setup in sync. The starting runtime is Node.js 24; no paid service is needed to run the code locally.

## What to check before publishing

- Correct identity, email, education, and project links.
- Main navigation and keyboard focus on desktop and mobile.
- Project filters, all case-study links, and Back to top links.
- Light/dark theme toggle and persistence after a reload.
- Email action and copy feedback, including restricted-clipboard fallback.
- No horizontal overflow at 320, 390, 768, and 1440 CSS pixels.
- No broken images or browser console errors.
- Build outputs include the font license and social preview image.
- No secrets, personal database dumps, or real candidate information in the repository or public assets.

## Recovery

Git records the source history. Before a large redesign, create a branch or tag. Restore a known good revision, build it, and publish that revision through Sites if needed. Do not rewrite repository history as a routine rollback method.

The local `.openai/hosting.json` identifies the existing Site. Preserve its ID when updating that Site. It is configuration, not a credential. Never commit temporary write tokens or authentication headers.

The output is also portable to any static host that serves directory `index.html` files. Each prerendered HTML document includes a `<meta http-equiv="Content-Security-Policy">` tag (`default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `img-src 'self'`, `font-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`) and `<meta name="referrer" content="strict-origin-when-cross-origin">`. Because `<meta>` CSP tags cannot enforce `frame-ancestors`, configure complementary HTTP response headers at your CDN or static host where supported:

- `X-Frame-Options: DENY` (and `frame-ancestors 'none'` in an HTTP `Content-Security-Policy` header)
- `X-Content-Type-Options: nosniff`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (on HTTPS custom domains)

## Live-app directory

`liveApps` in `src/data/site.js` drives `/links/`. Verify each destination before changing a URL. Keep browser-only data boundaries and the separate Render / Google AI Studio versions explicit.

The CPMS React, AlgoTrace, and CrushCache repositories now have GitHub Actions workflows that build and deploy GitHub Pages after pushes to main. CPMS deploys changes under `CPMS-React/`. Password Generator uses its pre-existing main-branch Pages deployment and a separate test workflow. Check Actions before assuming a push is live. These workflows do not publish this private portfolio repository.
