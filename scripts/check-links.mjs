// Checks the built site for dead internal links, and for page links without a
// final "/" (each of those costs the visitor an extra redirect).
// Run: npm run build && npm run check:links
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const pages = readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const problems = new Set();

for (const page of pages) {
  const html = readFileSync(join(DIST, page), 'utf8');
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (url === '#' && !html.includes('id="gcal-link"')) problems.add(`${page}: link goes nowhere (#)`);
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    const path = decodeURIComponent(url.split(/[?#]/)[0]);
    const file = join(DIST, path);
    if (!existsSync(file)) problems.add(`${page}: ${url} does not exist`);
    else if (statSync(file).isDirectory()) {
      if (!existsSync(join(file, 'index.html'))) problems.add(`${page}: ${url} has no page`);
      else if (!path.endsWith('/')) problems.add(`${page}: ${url} needs a final /`);
    }
  }
}

if (problems.size) {
  console.error([...problems].join('\n'));
  process.exit(1);
}
console.log(`Links OK on ${pages.length} pages.`);
