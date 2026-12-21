# Design rationale

Research reviewed on 21 December 2026:

- [Brittany Chiang](https://brittanychiang.com/): sticky two-column split (`48%` left sidebar / `52%` scrolling right content on `>= 1024px`), midnight slate canvas (`#0f172a`), teal highlights (`#5eead4`), scroll-spy jump indicators, subtle cursor spotlight, sibling list dimming on hover, and full archive table pattern.
- [developer-portfolios](https://github.com/emmabostian/developer-portfolios): curated patterns across modern engineering portfolios (`carlton.dev`, `dalelarroder.com`, `bradeac.dev`) emphasizing restrained 2–3 color palettes, scannable typographic contrast, clean project archives, and immediate access to GitHub, LinkedIn, Email, and Resume.

These references informed the visual system and interaction architecture—never copied prose or borrowed artwork. Every project summary, case study, and skill claim is original and grounded in verified repositories.

## Visual system

- Midnight slate canvas (`#0f172a`) paired with teal highlights (`#5eead4`) in dark mode, plus a persisted accessible light slate theme (`#f8fafc` / `#0f766e`).
- Self-hosted Inter variable font (`font-feature-settings: "ss03", "cv02", "cv11"`) with system fallbacks and strict CSP (`style-src 'self'`, zero inline scripts or inline `style=""` attributes).
- Sticky left sidebar (`<header>`) with animated jump-link hairline indicators above `1024px`, collapsing cleanly above mobile sticky section headers below `1024px`.
- Interactive hover card overlays with sibling list dimming on hover-capable desktop viewports and diagonal arrow hover shifts.

## Content priorities

The sticky sidebar introduces the student's identity (`B.Tech · Computer Science & Engineering`, JNTU Anantapur) and links directly to `About`, `Focus & Experience`, `Projects`, `Skills`, `Contact`, and the printable `/resume/` page. Selected case studies (`CPMS`, `SmartGovAI-2026`, `RemoteFS`, `AlgoTrace`) pair thumbnails with live demo and source links, backed by `/links/` (full project archive table + interactive editions). No percentage skill bars, invented testimonials, or fabricated metrics are included.
