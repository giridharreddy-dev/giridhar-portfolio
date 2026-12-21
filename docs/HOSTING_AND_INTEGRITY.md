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

- **Access Split:** The website is intended to be public while the GitHub source repository stays private.
- **Independent Publishing:** GitHub Actions validates builds and checks, but does **not** automatically deploy the hosted Sites output. Run `npm run build` and publish `dist/` through the existing Sites project after review.
- **Static Portability:** The `dist/` output works on any static host (`npm run build`), requiring no backend runtime, database, or API keys.

## Content & Asset Integrity

Project descriptions are grounded directly in the owner's GitHub profile and repository READMEs without claiming employment, production adoption, or synthetic metrics:

- **CPMS:** Imagery shows the browser-only local `/demo` sample workspace with fictional accounts; the authenticated Express/MySQL mode runs separately.
- **SmartGovAI:** Case-study imagery captures the live Render application (`https://smartgovai-2026.onrender.com/`) in English-default mode with Telugu and Hindi language switchers; Google AI Studio (`SmaerGovAI-v2`) is listed separately in `/links/`.
- **RemoteFS:** Uses an original architecture diagram reflecting the Java RMI CLI implementation.
- **AlgoTrace:** Case-study imagery captures the live 36-algorithm GitHub Pages WebAssembly lab (`https://giridharreddy-dev.github.io/algotrace/`).
- **Font License:** Preserved in `public/inter-license.txt`.
