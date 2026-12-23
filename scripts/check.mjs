import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import { profile, projects, projectPath, liveApps, stripBase } from '../src/data/site.js';
import { applyBasePath, getBaseFromArgs } from './build.mjs';

const base = getBaseFromArgs();
const routes = ['/', '/links/', '/resume/', ...projects.map(projectPath), '/404.html'];
const fileFor = (route) =>
  route.endsWith('.html')
    ? `dist${route}`
    : `dist${route.endsWith('/') ? route : route + '/'}index.html`;
const pages = new Map();
let links = 0;

for (const route of routes) {
  const html = await readFile(fileFor(route), 'utf8');
  pages.set(route, html);

  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  assert.equal(headings.filter((level) => level === 1).length, 1, `${route}: exactly one h1`);
  assert.equal(headings[0], 1, `${route}: first heading must be h1`);
  for (let i = 1; i < headings.length; i++) {
    assert(
      headings[i] <= headings[i - 1] + 1,
      `${route}: skipped heading level from h${headings[i - 1]} to h${headings[i]}`,
    );
  }

  assert(html.includes('<meta name="description"'), `${route}: description`);
  const canonicalUrl = `${profile.origin}${applyBasePath(route, base)}`;
  assert(html.includes(`rel="canonical" href="${canonicalUrl}"`), `${route}: canonical`);
  assert(html.includes('<meta property="og:title"'), `${route}: og:title`);
  assert(html.includes('<meta property="og:description"'), `${route}: og:description`);
  assert(html.includes(`<meta property="og:url" content="${canonicalUrl}"`), `${route}: og:url`);
  assert(html.includes('og:image'), `${route}: social image`);
  assert(html.includes('<meta name="twitter:card"'), `${route}: twitter:card`);
  assert(html.includes('<meta name="twitter:title"'), `${route}: twitter:title`);
  assert(html.includes('<meta name="twitter:image"'), `${route}: twitter:image`);
  assert(
    html.includes('<meta name="referrer" content="strict-origin-when-cross-origin"'),
    `${route}: referrer policy`,
  );

  const cspMatch = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
  assert(cspMatch, `${route}: Content-Security-Policy meta tag`);
  assert(!cspMatch[1].includes('unsafe-inline'), `${route}: CSP must not allow unsafe-inline`);
  assert(!cspMatch[1].includes('unsafe-eval'), `${route}: CSP must not allow unsafe-eval`);
  assert(
    !cspMatch[1].includes('frame-ancestors'),
    `${route}: frame-ancestors is ignored in meta CSP`,
  );

  if (route === '/404.html') {
    assert(html.includes('<meta name="robots" content="noindex"'), `${route}: noindex meta`);
  }

  assert(!html.includes('<!--app-html-->'), `${route}: HTML must be prerendered`);
  assert(!html.includes('<!--app-head-->'), `${route}: head must be prerendered`);
  assert(!/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(html), `${route}: no inline scripts`);
  assert(!/\sstyle="/i.test(html), `${route}: no inline style attributes`);
  assert(!/\son[a-z]+\s*=/i.test(html), `${route}: no inline event handlers`);

  assert(html.includes('class="skip-link" href="#main"'), `${route}: skip link`);
  assert(/<main\b[^>]*\bid="main"/.test(html), `${route}: main landmark`);
  assert(/<main\b[^>]*\btabindex="-1"/i.test(html), `${route}: focusable main landmark`);
  assert(html.includes('<header '), `${route}: header landmark`);
  assert(html.includes('<nav '), `${route}: nav landmark`);
  assert(html.includes('<footer '), `${route}: footer landmark`);

  for (const btn of html.matchAll(/<button\b([^>]*)>/g)) {
    assert(/\btype="(?:button|submit|reset)"/.test(btn[1]), `${route}: button missing type`);
  }
  for (const img of html.matchAll(/<img\b([^>]*)>/g)) {
    const attrs = img[1];
    assert(/\balt="[^"]+"/.test(attrs), `${route}: img missing non-empty alt`);
    assert(/\bwidth="\d+"/.test(attrs), `${route}: img missing numeric width`);
    assert(/\bheight="\d+"/.test(attrs), `${route}: img missing numeric height`);
  }
  for (const anchor of html.matchAll(/<a\b([^>]*)>/g)) {
    if (/target="_blank"/.test(anchor[1])) {
      assert(
        /rel="noopener noreferrer"/.test(anchor[1]),
        `${route}: target="_blank" must include rel="noopener noreferrer"`,
      );
    }
  }

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${route}: unique IDs`);
}

for (const [route, html] of pages) {
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (/^(mailto:|data:|https?:)/.test(raw)) continue;
    const target = new URL(raw, profile.origin + applyBasePath(route, base));
    if (target.origin !== profile.origin) continue;
    const strippedPath = stripBase(target.pathname, base);
    const pageRoute = strippedPath === '/' ? '/' : strippedPath;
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
  for (const match of css.matchAll(/url\((?:["']?)(\/[^)"']+)/g)) {
    await access(`dist${stripBase(match[1], base)}`);
  }
}

for (const asset of [
  '.nojekyll',
  'social-card.png',
  'favicon.svg',
  'theme.js',
  'inter-license.txt',
  'robots.txt',
  'sitemap.xml',
]) {
  await access(`dist/${asset}`);
}

const robotsTxt = await readFile('dist/robots.txt', 'utf8');
assert(
  robotsTxt.includes(`Sitemap: ${profile.origin}${applyBasePath('/sitemap.xml', base)}`),
  'robots.txt must declare sitemap URL',
);

const sitemapXml = await readFile('dist/sitemap.xml', 'utf8');
for (const route of routes) {
  if (route === '/404.html') {
    assert(!sitemapXml.includes('/404.html'), 'sitemap.xml must exclude /404.html');
  } else {
    assert(
      sitemapXml.includes(`<loc>${profile.origin}${applyBasePath(route, base)}</loc>`),
      `sitemap.xml missing ${route}`,
    );
  }
}

await access('.prerender').then(
  () => {
    throw new Error('.prerender temporary directory must be cleaned up after build');
  },
  () => {},
);

assert.equal(
  new Set(projects.map((p) => p.slug)).size,
  projects.length,
  'Project slugs must be unique',
);
assert.equal(
  new Set(liveApps.map((app) => app.name)).size,
  liveApps.length,
  'Live app names must be unique',
);
for (const app of liveApps) {
  assert(app.url.startsWith('https://'), `${app.name}: live URL must use https://`);
  assert(
    !app.source || app.source.startsWith('https://'),
    `${app.name}: source URL must use https://`,
  );
}

console.log(
  `PASS: ${routes.length} prerendered pages, ${links} internal links/assets, CSP, accessibility, metadata, anchors, fonts, and project IDs.`,
);
