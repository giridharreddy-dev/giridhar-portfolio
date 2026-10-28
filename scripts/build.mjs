import { spawnSync } from 'node:child_process';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

for (const args of [
  ['build'],
  ['build', '--ssr', 'src/entry-server.jsx', '--outDir', '.prerender'],
]) {
  const result = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', ...args], {
    stdio: 'inherit',
  });
  if (result.status !== 0) process.exit(result.status || 1);
}
const { render, profile, projects, projectPath } = await import(
  pathToFileURL(path.resolve('.prerender/entry-server.js'))
);
const template = await readFile('dist/index.html', 'utf8');
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const routes = [
  {
    route: '/',
    title: `${profile.name} — Student Developer`,
    description:
      'Computer science student at JNTU Anantapur building with React, Node.js, Python, Java, and databases. Explore selected projects and technical case studies.',
  },
  {
    route: '/links/',
    title: `Live apps — ${profile.shortName}`,
    description:
      'Try CPMS, both SmartGovAI versions, AlgoTrace, and browser utilities. Explore live applications with clear hosting and data boundaries.',
  },
  ...projects.map((project) => ({
    route: projectPath(project),
    title: `${project.name} — ${profile.shortName}`,
    description: project.summary,
  })),
  {
    route: '/404.html',
    title: `Page not found — ${profile.shortName}`,
    description: 'This page could not be found. Return to the portfolio to explore projects.',
  },
];
for (const page of routes) {
  const canonical = profile.origin + page.route;
  const head = `<title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"/><link rel="canonical" href="${canonical}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="${profile.name}"/><meta property="og:title" content="${escape(page.title)}"/><meta property="og:description" content="${escape(page.description)}"/><meta property="og:url" content="${canonical}"/><meta property="og:image" content="${profile.origin}/social-card.png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content="Giridhar Reddy Challa — Student Developer. React, Node.js, Python, Java, and databases."/><meta name="twitter:card" content="summary_large_image"/>${page.route === '/404.html' ? '<meta name="robots" content="noindex"/>' : ''}`;
  const file = page.route.endsWith('.html') ? `dist${page.route}` : `dist${page.route}index.html`;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(
    file,
    template.replace('<!--app-head-->', head).replace('<!--app-html-->', render(page.route)),
  );
}
await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${profile.origin}/sitemap.xml\n`,
);
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes
    .filter((p) => p.route !== '/404.html')
    .map((p) => `<url><loc>${profile.origin}${p.route}</loc></url>`)
    .join('')}</urlset>`,
);
console.log(`Prerendered ${routes.length} pages with canonical metadata and a sitemap.`);
