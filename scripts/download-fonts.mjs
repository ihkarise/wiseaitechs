/**
 * Download self-hosted Poppins Latin woff2 subsets.
 * Run: node scripts/download-fonts.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public', 'fonts', 'poppins');
const base = 'https://cdn.jsdelivr.net/npm/@fontsource/poppins@5.2.6/files';
const weights = [400, 500, 600, 700, 800];

fs.mkdirSync(outDir, { recursive: true });

for (const w of weights) {
  const name = `poppins-latin-${w}-normal.woff2`;
  const url = `${base}/${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log(`${name}  ${(buf.length / 1024).toFixed(1)}KB`);
}

console.log('Done.');
