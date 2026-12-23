import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

export const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function getRoutes(projectList, siteProfile, toProjectPath = (p) => `/projects/${p.slug}/`) {
  return [
    {
      route: '/',
      title: `${siteProfile.name} — Student Developer`,
      description:
        'Computer science student at JNTU Anantapur building with React, Node.js, Python, Java, and databases. Explore selected projects and technical case studies.',
    },
    {
      route: '/links/',
      title: `Live apps — ${siteProfile.shortName}`,
      description:
        'Try CPMS, both SmartGovAI versions, AlgoTrace, Endless Runner 3D, and browser utilities. Explore live applications with clear hosting and data boundaries.',
    },
    {
      route: '/resume/',
      title: `Academic Resume — ${siteProfile.name}`,
      description:
        'Printable academic resume for Giridhar Reddy Challa covering B.Tech CSE education at JNTU Anantapur, selected engineering projects, and technical stack.',
    },
    ...projectList.map((project) => ({
      route: toProjectPath(project),
      title: `${project.name} — ${siteProfile.shortName}`,
      description: project.summary,
    })),
    {
      route: '/404.html',
      title: `Page not found — ${siteProfile.shortName}`,
      description: 'This page could not be found. Return to the portfolio to explore projects.',
    },
  ];
}

export function getBaseFromArgs(argv = process.argv.slice(2), env = process.env) {
  const flag = argv.find((arg) => arg.startsWith('--base='));
  const raw = flag ? flag.slice('--base='.length) : env.BASE_PATH || '/';
  const trimmed = String(raw || '/').trim();
  if (!trimmed || trimmed === '/') return '/';
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`;
}

export function applyBasePath(route = '/', base = '/') {
  const raw = String(route || '/');
  if (!raw || raw.startsWith('#') || /^(?:https?:|mailto:|data:)/.test(raw)) return raw;
  const clean = raw.startsWith('/') ? raw : `/${raw}`;
  if (base === '/') return clean;
  const prefix = base.slice(0, -1);
  if (clean === prefix || clean.startsWith(`${prefix}/`)) return clean;
  return clean === '/' ? `${prefix}/` : `${prefix}${clean}`;
}

export function buildHead(page, siteProfile, base = '/') {
  assert(
    siteProfile.origin.startsWith('https://') && !siteProfile.origin.endsWith('/'),
    'profile.origin must be an HTTPS origin without a trailing slash',
  );
  const canonical = `${siteProfile.origin}${applyBasePath(page.route, base)}`;
  const socialImage = `${siteProfile.origin}${applyBasePath('/social-card.png', base)}`;
  const socialAlt = `${siteProfile.name} — Student Developer. React, Node.js, Python, Java, and databases.`;
  const robots = page.route === '/404.html' ? '<meta name="robots" content="noindex"/>' : '';

  return [
    `<meta http-equiv="Content-Security-Policy" content="${CSP_POLICY}"/>`,
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}"/>`,
    `<link rel="canonical" href="${escapeHtml(canonical)}"/>`,
    '<meta property="og:type" content="website"/>',
    '<meta property="og:locale" content="en_US"/>',
    `<meta property="og:site_name" content="${escapeHtml(siteProfile.name)}"/>`,
    `<meta property="og:title" content="${escapeHtml(page.title)}"/>`,
    `<meta property="og:description" content="${escapeHtml(page.description)}"/>`,
    `<meta property="og:url" content="${escapeHtml(canonical)}"/>`,
    `<meta property="og:image" content="${escapeHtml(socialImage)}"/>`,
    '<meta property="og:image:width" content="1200"/>',
    '<meta property="og:image:height" content="630"/>',
    `<meta property="og:image:alt" content="${escapeHtml(socialAlt)}"/>`,
    '<meta name="twitter:card" content="summary_large_image"/>',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}"/>`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}"/>`,
    `<meta name="twitter:image" content="${escapeHtml(socialImage)}"/>`,
    `<meta name="twitter:image:alt" content="${escapeHtml(socialAlt)}"/>`,
    robots,
  ].join('');
}

export async function buildSite(base = getBaseFromArgs()) {
  await rm('.prerender', { recursive: true, force: true });

  for (const args of [
    ['build', `--base=${base}`],
    ['build', '--ssr', 'src/entry-server.jsx', '--outDir', '.prerender', `--base=${base}`],
  ]) {
    const result = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', ...args], {
      stdio: 'inherit',
    });
    if (result.status !== 0) process.exit(result.status || 1);
  }

  try {
    const { render, profile, projects, projectPath } = await import(
      pathToFileURL(path.resolve('.prerender/entry-server.js'))
    );
    const template = await readFile('dist/index.html', 'utf8');
    assert(template.includes('<!--app-head-->'), 'dist/index.html is missing <!--app-head-->');
    assert(template.includes('<!--app-html-->'), 'dist/index.html is missing <!--app-html-->');

    const routes = getRoutes(projects, profile, projectPath);
    for (const page of routes) {
      const head = buildHead(page, profile, base);
      const file = page.route.endsWith('.html')
        ? `dist${page.route}`
        : `dist${page.route}index.html`;
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(
        file,
        template.replace('<!--app-head-->', head).replace('<!--app-html-->', render(page.route)),
      );
    }

    await writeFile('dist/.nojekyll', '');
    await writeFile(
      'dist/robots.txt',
      `User-agent: *\nAllow: /\nSitemap: ${profile.origin}${applyBasePath('/sitemap.xml', base)}\n`,
    );

    const sitemapEntries = routes
      .filter((p) => p.route !== '/404.html')
      .map(
        (p) =>
          `  <url><loc>${escapeHtml(`${profile.origin}${applyBasePath(p.route, base)}`)}</loc></url>`,
      )
      .join('\n');
    await writeFile(
      'dist/sitemap.xml',
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`,
    );

    console.log(`Prerendered ${routes.length} pages with canonical metadata and a sitemap.`);
  } finally {
    await rm('.prerender', { recursive: true, force: true });
  }
}

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) await buildSite();
