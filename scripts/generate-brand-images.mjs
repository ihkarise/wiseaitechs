/**
 * One-time / on-demand generator for responsive brand image variants.
 * Run: node scripts/generate-brand-images.mjs
 * Requires: sharp (transitive dependency via Astro)
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const publicAssets = path.join(root, 'public', 'assets');

const images = [
  {
    name: 'logo-full',
    source: 'logo-full.png',
    widths: [130, 166, 260, 332, 681],
  },
  {
    name: 'logo-mono',
    source: 'logo-mono.png',
    widths: [50, 100, 150, 300],
  },
  {
    name: 'logo-icon',
    source: 'logo-icon.png',
    widths: [51, 102, 204, 340],
  },
];

for (const img of images) {
  const srcPath = path.join(publicAssets, img.source);
  const outDir = path.join(publicAssets, img.name);
  fs.mkdirSync(outDir, { recursive: true });

  const meta = await sharp(srcPath).metadata();
  console.log(`\n${img.name}: ${meta.width}x${meta.height}`);

  for (const w of img.widths) {
    if (w > meta.width) continue;
    const base = path.join(outDir, `${w}w`);
    const pipeline = sharp(srcPath).resize(w, null, { withoutEnlargement: true });

    await pipeline.clone().avif({ quality: 65, effort: 4 }).toFile(`${base}.avif`);
    await pipeline.clone().webp({ quality: 82 }).toFile(`${base}.webp`);

    const avifSize = fs.statSync(`${base}.avif`).size;
    const webpSize = fs.statSync(`${base}.webp`).size;
    console.log(`  ${w}w  avif=${(avifSize / 1024).toFixed(1)}KB  webp=${(webpSize / 1024).toFixed(1)}KB`);
  }
}

console.log('\nDone.');
