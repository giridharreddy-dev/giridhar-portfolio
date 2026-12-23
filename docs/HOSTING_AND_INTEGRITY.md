# Hosting, Privacy & Content Integrity

> Detailed production metadata rules, deployment privacy boundaries, and content verification notes moved from `README.md`.

## Validation Scope

```powershell
npm run format:check
npm run build
npm run check
npm test
```

The checker (`scripts/check.mjs`) and test suite (`tests/portfolio.test.mjs`) verify prerendered routes, single-`<h1>` heading hierarchy, unique element IDs, landmarks, explicit `<button type="button">` attributes, CSP & referrer `<meta>` tags, canonical URLs, internal anchors, font assets, and project metadata consistency. GitHub Actions runs these checks on Node.js 24 (`npm ci --ignore-scripts`).

## Hosting & Source Privacy

- **Public GitHub Pages Hosting:** Deployed directly from `giridharreddy-dev/giridhar-portfolio` via `.github/workflows/pages.yml` (`npm run build:pages` & `npm run check:pages`) to **`https://giridharreddy-dev.github.io/giridhar-portfolio/`**.
- **Automated Deployment:** Pushes to `main` build subpath-aware static HTML (`--base=/giridhar-portfolio/`) and deploy to GitHub Pages via `actions/deploy-pages`.
- **Static Portability:** The `dist/` output includes `.nojekyll` and works on GitHub Pages or any static host requiring zero backend runtime, database, or API keys.

## Content & Asset Integrity

Project descriptions are grounded directly in the owner's GitHub profile and repository READMEs without claiming employment, production adoption, or synthetic metrics:

- **CPMS:** Imagery shows the browser-only local `/demo` sample workspace with fictional accounts; the authenticated Express/MySQL mode runs separately.
- **SmartGovAI:** Case-study imagery captures the live Render application (`https://smartgovai-2026.onrender.com/`) in English-default mode with Telugu and Hindi language switchers; Google AI Studio (`SmaerGovAI-v2`) is listed separately in `/links/`.
- **RemoteFS:** Uses an original architecture diagram reflecting the Java RMI CLI implementation.
- **AlgoTrace:** Case-study imagery captures the live 36-algorithm GitHub Pages WebAssembly lab (`https://giridharreddy-dev.github.io/algotrace/`).
- **Font License:** Preserved in `public/inter-license.txt`.
