// Verifies every internal href/src in the built site resolves to a file in dist.
// Run after `npm run build`; also runs in CI.
//
// The site origin and base path come from the sitemap, so this file does not
// duplicate astro.config.mjs: links written as absolute URLs to our own site are
// checked like any other internal link.

import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = 'dist';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

async function siteFromSitemap() {
  const maps = (await readdir(DIST)).filter((f) => /^sitemap-\d+\.xml$/.test(f)).sort();
  if (!maps.length) throw new Error(`no sitemap-*.xml in ${DIST}; run npm run build first`);
  const xml = await readFile(join(DIST, maps[0]), 'utf8');
  const loc = xml.match(/<loc>([^<]+)<\/loc>/)?.[1];
  if (!loc) throw new Error(`no <loc> in ${maps[0]}`);
  const url = new URL(loc);
  return { origin: url.origin, base: url.pathname.replace(/\/$/, '') };
}

async function exists(path) {
  try {
    await stat(join(DIST, path));
    return true;
  } catch {
    return false;
  }
}

async function resolve(pathname, base) {
  // dist holds the site root; the base path only exists in the deployed URL.
  const clean = (pathname.slice(base.length) || '/').split('#')[0].split('?')[0];
  if (!clean) return true; // same-page anchor
  const candidates = [];
  if (clean.endsWith('/')) {
    candidates.push(clean + 'index.html', clean.slice(0, -1) + '.html');
  } else if (/\.[a-z0-9]+$/i.test(clean)) {
    candidates.push(clean);
  } else {
    candidates.push(clean + '/index.html', clean + '.html', clean);
  }
  for (const candidate of candidates) {
    if (await exists(candidate.replace(/^\//, ''))) return true;
  }
  return false;
}

const { origin, base } = await siteFromSitemap();
const files = await walk(DIST);
const problems = [];
const skipped = { external: 0, hash: 0, page: 0 };

for (const file of files) {
  const pageUrl = '/' + relative(DIST, file).split('\\').join('/');
  // The 404 page is built once, for the path /404, so its language switcher
  // points at /404/ and /zh/404/ — correct behaviour at runtime (they render the
  // 404 page again in the other language) but not real pages in dist.
  if (pageUrl === '/404.html') {
    skipped.page += 1;
    continue;
  }
  const html = await readFile(file, 'utf8');
  const pageDir = base + pageUrl.replace(/[^/]*$/, '');
  for (const match of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    const raw = match[1];
    if (!raw || raw.startsWith('#') || raw.startsWith('data:') || raw.startsWith('mailto:')) {
      skipped.hash += 1;
      continue;
    }

    let absolute;
    if (/^https?:\/\//i.test(raw)) {
      const url = new URL(raw);
      if (url.origin !== origin) {
        skipped.external += 1;
        continue;
      }
      absolute = url.pathname;
    } else if (raw.startsWith('//')) {
      skipped.external += 1;
      continue;
    } else {
      absolute = raw.startsWith('/') ? raw : new URL(raw, 'http://local' + pageDir).pathname;
    }

    if (!absolute.startsWith(base + '/') && absolute !== base) {
      problems.push({ file: pageUrl, href: raw, reason: 'outside base path' });
      continue;
    }
    if (!(await resolve(absolute, base))) {
      problems.push({ file: pageUrl, href: raw, reason: 'missing target' });
    }
  }
}

console.log(
  `checked ${files.length} pages against ${origin}${base}, ` +
    `${skipped.external} external and ${skipped.hash} anchor-only links skipped, ` +
    `${skipped.page} page(s) excluded`
);

if (problems.length) {
  const unique = [...new Map(problems.map((p) => [p.file + p.href, p])).values()];
  console.error(`FAIL: ${unique.length} broken internal links`);
  for (const p of unique.slice(0, 40)) {
    console.error(`  ${p.file} -> ${p.href} (${p.reason})`);
  }
  process.exit(1);
}

console.log('OK: every internal link resolves to a built page or asset');
