import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import { profile, projects, projectPath } from '../src/data/site.js';

const routes = ['/', '/links/', ...projects.map(projectPath), '/404.html'];
const fileFor = (route) =>
  route.endsWith('.html')
    ? `dist${route}`
    : `dist${route.endsWith('/') ? route : route + '/'}index.html`;
const pages = new Map();
let links = 0;
for (const route of routes) {
  const html = await readFile(fileFor(route), 'utf8');
  pages.set(route, html);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${route}: exactly one h1`);
  assert(html.includes('<meta name="description"'), `${route}: description`);
  assert(html.includes(`rel="canonical" href="${profile.origin}${route}"`), `${route}: canonical`);
  assert(html.includes('og:image'), `${route}: social image`);
  assert(!html.includes('<!--app-html-->'), `${route}: HTML must be prerendered`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${route}: unique IDs`);
}
for (const [route, html] of pages) {
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (/^(mailto:|data:|https?:)/.test(raw)) continue;
    const target = new URL(raw, profile.origin + route);
    if (target.origin !== profile.origin) continue;
    const pageRoute = target.pathname === '/' ? '/' : target.pathname;
    const file = path.extname(pageRoute) ? `dist${pageRoute}` : fileFor(pageRoute);
    await access(file).catch(() => {
      throw new Error(`${route}: missing link or asset ${raw}`);
    });
    if (target.hash) {
      const content = await readFile(file, 'utf8');
      assert(content.includes(`id="${target.hash.slice(1)}"`), `${route}: missing anchor ${raw}`);
    }
    links++;
  }
}
for (const asset of await readdir('dist/assets')) {
  if (!asset.endsWith('.css')) continue;
  const css = await readFile(`dist/assets/${asset}`, 'utf8');
  for (const match of css.matchAll(/url\((?:["']?)(\/assets\/[^)"']+)/g))
    await access(`dist${match[1]}`);
}
for (const asset of ['social-card.png', 'favicon.svg', 'theme.js', 'robots.txt', 'sitemap.xml'])
  await access(`dist/${asset}`);
assert.equal(
  new Set(projects.map((p) => p.slug)).size,
  projects.length,
  'Project slugs must be unique',
);
console.log(
  `PASS: ${routes.length} prerendered pages, ${links} internal links/assets, metadata, anchors, fonts, and project IDs.`,
);
