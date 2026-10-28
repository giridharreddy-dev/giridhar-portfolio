# Verification record

Review date: 28 October 2026.

## Local automated checks

- Reproducible dependency installation from the lockfile.
- Prettier formatting check.
- Production client build and build-time React rendering.
- Five HTML pages: home, three case studies, and the not-found page.
- 109 internal links and asset references checked, including hash anchors and the contribution section.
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
