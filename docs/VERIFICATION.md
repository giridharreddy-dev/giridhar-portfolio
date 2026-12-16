# Verification record

Review date: 28 October 2026.

## Local automated checks

- Reproducible dependency installation from the lockfile.
- Prettier formatting check.
- Production client build and build-time React rendering.
- Six HTML pages: home, live-app directory, three case studies, and the not-found page.
- 130 internal links and asset references checked, including hash anchors and the contribution section.
- Unique element IDs, one H1 per page, canonical metadata, social image, sitemap, and font assets checked.
- Dependency installation audit reported no known vulnerabilities at the time of this review. This is not a security audit of the application or the featured projects.

## Browser checks

- Desktop layout at 1440 CSS pixels.
- Phone navigation opens, links navigate, and the menu closes after selection.
- No horizontal page overflow at 320, 390, 768, and 1440 CSS pixels.
- Project filter selects the expected project and resets to the full selection.
- All three case-study pages display the correct project content.
- Light/dark theme toggle works and persists between page loads.
- Email-copy action displays a clipboard confirmation.
- No React hydration or browser console errors were reported in the checked pages.

## Limits of verification

No Lighthouse performance score, search-engine ranking, screen-reader certification, or formal accessibility conformance is claimed. The featured applications were not all rerun or independently security-audited during this portfolio task. Their descriptions are grounded in published repository documentation, with a fresh sample-workspace capture for CPMS.

## GitHub-hosted demos — 28 October 2026

- CPMS React: 23 existing tests pass. Standalone sample build opens at the GitHub project subpath; sample applications and role switching work. On the public URL, a new sample application persisted through reload. It does not deploy the Express API, MySQL, or Angular implementation.
- AlgoTrace: 33 Python tests pass. Browser edition runs the original Python modules through a self-hosted Pyodide module worker. Local browser checks completed sorting [3, 2, 1] to [1, 2, 3], side-by-side traces, and all 14 sort comparisons. Public GitHub Pages startup also completed and sorted [3, 2, 1] to [1, 2, 3]. The initial runtime download was slow on the checked connection.
- Password Generator: four generation/validation tests pass. Browser settings, 48-character numbers-only indicator, batch feedback, and empty-set validation checked. Browser observation redacts generated password fields, so character-content assertions rely on the core tests.
- CrushCache: sample-name calculation produces a result in browser-only mode and reports no submissions. Netlify/Airtable/Redis functions are not deployed to Pages. Sharing controls were not exercised.
- GitHub Actions deployment runs succeeded for all four public repositories. Password Generator retains its existing branch-based Pages configuration; the other three deploy built artifacts through Actions.
- SmartGovAI v2's supplied AI Studio URL opens its Telugu interface. The directory attributes Google AI Studio to the user's confirmation and labels the GitHub code as a related repository, without claiming it matches the hosted build.

- The new directory was checked at desktop size and 390/320 CSS pixels, including phone navigation and light/dark themes. No horizontal overflow or React console errors were found in those checks.

## Production-readiness verification — 16 December 2026

- `npm ci --ignore-scripts`: installed lockfile dependencies cleanly with 0 vulnerabilities.
- `npm run format:check`: passed across all repository files.
- `npm run build`: built client and SSR bundles, prerendered 6 HTML pages with strict CSP meta tags, OG/Twitter tags, `robots.txt`, and `sitemap.xml`, and removed `.prerender/`.
- `npm run check`: passed across 6 prerendered pages, 130 internal links/assets, CSP, accessibility invariants, metadata, anchors, fonts, `inter-license.txt`, and unique project/live-app identifiers.
- `npm test`: passed `9/9` tests across 3 suites in `tests/portfolio.test.mjs`.
- Note: Interactive browser re-testing was not re-executed in this CLI pass; the 28 October 2026 browser checks remain historical prior evidence.
