// Runs after `vite build`. GitHub Pages has no rewrite rules, so every real route gets its own
// index.html (the app shell with that page's title and description). Deep links then answer 200
// and link previews show the right text. Also writes redirects for the old blog URLs and a sitemap.
// ponytail: shells only, the body is still rendered in the browser. Prerender if search ranking starts to matter.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { companies, years } from '../src/data/work';
import { frontmatter } from './md';

assert.equal(years('Dec 2025 - Aug 2026'), '2025–26');
assert.equal(years('Jul 2025 - Sep 2025'), '2025');
assert.equal(years('2026 - Present'), '2026–');

const SITE = 'https://zhreyu.github.io';
const shell = readFileSync('dist/index.html', 'utf8');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function write(route: string, html: string) {
  mkdirSync(`dist${route}`, { recursive: true });
  writeFileSync(`dist${route}index.html`, html);
}

function page(route: string, title: string, description: string) {
  const html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} · Shreyas S.</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`);
  assert.notEqual(html, shell, `no meta tags replaced for ${route}`);
  write(route, html);
  return route;
}

const redirect = (from: string, to: string) =>
  write(from, `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Moved here</a>`);

const routes = ['/'];

for (const c of companies.filter((c) => c.tasks.length)) {
  routes.push(page(`/work/${c.id}/`, c.name, c.summary));
  for (const t of c.tasks) routes.push(page(`/work/${c.id}/task/${t.id}/`, t.title, t.deck.problem));
}

for (const file of readdirSync('content/writing')) {
  const { meta } = frontmatter(readFileSync(`content/writing/${file}`, 'utf8'));
  const route = `/writing/${file.replace(/\.md$/, '')}/`;
  routes.push(page(route, meta.title, meta.description));
  if (meta.oldUrl) redirect(meta.oldUrl, route);
}

// Pages of the retired Jekyll site that may still be linked from elsewhere.
for (const old of ['/blog/', '/about/', '/cv/', '/projects/', '/publications/', '/news/', '/work/']) redirect(old, '/');

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE}${r}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);

console.log(`shells: ${routes.length} routes`);
