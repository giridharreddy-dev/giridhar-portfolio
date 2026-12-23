import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { before, describe, test } from 'node:test';
import {
  profile,
  projects,
  liveApps,
  applyBase,
  stripBase,
  normalizePath,
  projectPath,
  resolveProject,
} from '../src/data/site.js';
import { CSP_POLICY, buildHead, escapeHtml, getRoutes } from '../scripts/build.mjs';

describe('site data and routing helpers', () => {
  test('normalizePath handles root, trailing slashes, index.html, and query/hash', () => {
    assert.equal(normalizePath('/'), '/');
    assert.equal(normalizePath('/index.html'), '/');
    assert.equal(normalizePath('/links/'), '/links');
    assert.equal(normalizePath('/links/index.html'), '/links');
    assert.equal(normalizePath('/projects/cpms/'), '/projects/cpms');
    assert.equal(normalizePath('/projects/cpms/index.html?view=1#scope'), '/projects/cpms');
    assert.equal(normalizePath('/404.html'), '/404.html');
    assert.equal(
      applyBase('/projects/cpms/', '/giridhar-portfolio/'),
      '/giridhar-portfolio/projects/cpms/',
    );
    assert.equal(applyBase('/', '/giridhar-portfolio/'), '/giridhar-portfolio/');
    assert.equal(
      stripBase('/giridhar-portfolio/projects/cpms/', '/giridhar-portfolio/'),
      '/projects/cpms/',
    );
    assert.equal(stripBase('/giridhar-portfolio/', '/giridhar-portfolio/'), '/');
  });

  test('resolveProject matches normalized case-study routes and rejects unknown slugs', () => {
    for (const project of projects) {
      assert.equal(resolveProject(projectPath(project))?.slug, project.slug);
      assert.equal(resolveProject(`/projects/${project.slug}/index.html`)?.slug, project.slug);
      assert.equal(resolveProject(`/projects/${project.slug}`)?.slug, project.slug);
    }
    assert.equal(resolveProject('/projects/unknown/'), undefined);
    assert.equal(resolveProject('/'), undefined);
  });

  test('project and liveApps metadata stays grounded and up to date', () => {
    const cpms = projects.find((p) => p.slug === 'cpms');
    assert(cpms, 'CPMS case study exists');
    assert(
      !cpms.limitations.includes('Automatic academic eligibility enforcement is not implemented'),
      'CPMS limitations must not claim academic eligibility is unimplemented',
    );
    assert(
      cpms.features.some((f) => /eligibility/i.test(f)),
      'CPMS features must document eligibility enforcement',
    );

    const algoTrace = liveApps.find((app) => app.name === 'AlgoTrace');
    assert(algoTrace, 'AlgoTrace entry exists in liveApps');
    assert(
      algoTrace.description.includes('36 algorithms'),
      'AlgoTrace description reflects 36 algorithms',
    );
    assert(
      !algoTrace.description.includes('32 algorithms'),
      'AlgoTrace description must not say 32 algorithms',
    );

    const endlessRunner = liveApps.find((app) => app.name === 'Endless Runner 3D');
    assert(endlessRunner, 'Endless Runner 3D entry exists in liveApps');
    assert.equal(endlessRunner.url, 'https://giridharreddy-dev.itch.io/endless-runner-3d');
    assert.equal(endlessRunner.source, `${profile.github}/endless-runner-3d`);
  });
});

describe('build metadata helpers', () => {
  test('escapeHtml encodes special characters safely', () => {
    assert.equal(escapeHtml(`A & "B" 'C' <D>`), 'A &amp; &quot;B&quot; &#39;C&#39; &lt;D&gt;');
  });

  test('buildHead produces strict CSP, canonical, and social tags', () => {
    const routes = getRoutes(projects, profile, projectPath);
    const homeHead = buildHead(routes[0], profile);
    assert(
      homeHead.includes(`<meta http-equiv="Content-Security-Policy" content="${CSP_POLICY}"/>`),
    );
    assert(homeHead.includes(`<link rel="canonical" href="${profile.origin}/"/>`));
    assert(homeHead.includes('<meta name="twitter:title"'));
    assert(!homeHead.includes('noindex'));

    const notFound = routes.find((r) => r.route === '/404.html');
    assert(notFound);
    assert(buildHead(notFound, profile).includes('<meta name="robots" content="noindex"/>'));
  });
});

describe('prerendered production bundle', () => {
  before(() => {
    if (!existsSync('dist/index.html')) {
      const result = spawnSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' });
      assert.equal(result.status, 0, 'production build succeeded');
    }
  });

  test('every prerendered page includes strict CSP, single h1, and accessible controls', async () => {
    const routes = ['/', '/links/', '/resume/', ...projects.map(projectPath), '/404.html'];
    for (const route of routes) {
      const file = route.endsWith('.html') ? `dist${route}` : `dist${route}index.html`;
      const html = await readFile(file, 'utf8');
      assert(html.includes(`<meta http-equiv="Content-Security-Policy" content="${CSP_POLICY}"/>`));
      assert(html.includes('<meta name="referrer" content="strict-origin-when-cross-origin"'));
      assert(html.includes('aria-label="GitHub (opens in a new tab)"') || route !== '/');
      assert(
        !/<button\b(?![^>]*\btype="button")/.test(html),
        `${route}: buttons require type="button"`,
      );
      assert(!/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(html), `${route}: no inline scripts`);
    }
  });

  test('home and links pages render expected project metadata and image dimensions', async () => {
    const homeHtml = await readFile('dist/index.html', 'utf8');
    assert(
      homeHtml.includes('width="1265" height="712"'),
      'Hero/CPMS image uses exact 1265x712 dimensions',
    );
    assert(
      homeHtml.includes('width="1425" height="885"'),
      'SmartGov image uses exact 1425x885 dimensions',
    );
    assert(homeHtml.includes('aria-label="GitHub (opens in a new tab)"'));
    assert(homeHtml.includes('aria-label="LinkedIn (opens in a new tab)"'));

    const linksHtml = await readFile('dist/links/index.html', 'utf8');
    assert(linksHtml.includes('aria-current="page"'), 'Live apps link marks current page');
    assert(
      linksHtml.includes('Project Archive'),
      'Links page includes Brittany Chiang style archive table',
    );
    assert(linksHtml.includes('36 algorithms'), 'Live apps lists 36 algorithms for AlgoTrace');
    assert(linksHtml.includes('Endless Runner 3D'), 'Live apps includes Endless Runner 3D');
    assert(linksHtml.includes('https://giridharreddy-dev.itch.io/endless-runner-3d'));

    const algoHtml = await readFile('dist/projects/algotrace/index.html', 'utf8');
    assert(algoHtml.includes('width="1024" height="575"'), 'AlgoTrace image dimensions present');
    assert(algoHtml.includes('36 algorithms'), 'AlgoTrace case study covers 36 algorithms');

    const resumeHtml = await readFile('dist/resume/index.html', 'utf8');
    assert(resumeHtml.includes('aria-current="page"'), 'Resume nav link marks current page');
    assert(resumeHtml.includes('Print / Save PDF'), 'Resume print action rendered');
    assert(resumeHtml.includes('JNTU Anantapur'), 'Resume displays university details');
  });

  test('CPMS case study omits stale eligibility limitation and documents eligibility checks', async () => {
    const cpmsHtml = await readFile('dist/projects/cpms/index.html', 'utf8');
    assert(!cpmsHtml.includes('Automatic academic eligibility enforcement is not implemented'));
    assert(cpmsHtml.includes('CGPA and branch eligibility checks'));
  });

  test('sitemap.xml and robots.txt are valid and exclude 404.html', async () => {
    const robots = await readFile('dist/robots.txt', 'utf8');
    assert.equal(robots, `User-agent: *\nAllow: /\nSitemap: ${profile.origin}/sitemap.xml\n`);
    const sitemap = await readFile('dist/sitemap.xml', 'utf8');
    assert(!sitemap.includes('/404.html'));
    assert(sitemap.includes(`<loc>${profile.origin}/</loc>`));
    assert(sitemap.includes(`<loc>${profile.origin}/links/</loc>`));
    assert(sitemap.includes(`<loc>${profile.origin}/resume/</loc>`));
    for (const project of projects) {
      assert(sitemap.includes(`<loc>${profile.origin}${projectPath(project)}</loc>`));
    }
    assert.equal(existsSync('.prerender'), false, '.prerender directory is cleaned after build');
    assert.equal(existsSync('dist/.nojekyll'), true, 'dist/.nojekyll is emitted for GitHub Pages');
    assert.equal(existsSync('dist/inter-license.txt'), true, 'dist/inter-license.txt is bundled');
    const notFoundHtml = await readFile('dist/404.html', 'utf8');
    assert(notFoundHtml.includes('<meta name="robots" content="noindex"'));
    assert(notFoundHtml.includes('Back to the portfolio'));
  });
});
