// Redraws the still pictures from the 3D scenes.
//   node scripts/pictures/render.mjs desk    → public/assets/desk/  (phones, slow computers)
//   node scripts/pictures/render.mjs tools   → src/content/tools/<tool>.webp, only where no picture exists
//   add --force to replace existing tool pictures
// Needs Playwright with Chromium, which the site itself does not use.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const what = process.argv[2], force = process.argv.includes('--force');
const { outputFiles: [js] } = await build({ entryPoints: ['scripts/pictures/tools.js'], bundle: true, write: false, format: 'iife', minify: true });
const font = (w) => `@font-face{font-family:Poppins;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`public/fonts/poppins/poppins-latin-${w}-normal.woff2`).toString('base64')})}`;
const save = (file, url) => { writeFileSync(file, Buffer.from(url.split(',')[1], 'base64')); console.log(file); };

const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const open = async (width, height) => {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
  await page.setContent(`<style>${[500, 600, 700, 800].map(font).join('')}body{margin:0;font-family:Poppins}</style>${[500, 600, 700, 800].map((w) => `<i style="font-weight:${w}">a</i>`).join('')}<canvas id="c" width="${width}" height="${height}"></canvas>`);
  await page.evaluate(() => document.fonts.ready);
  await page.addScriptTag({ content: js.text });
  return page;
};

if (what === 'desk') {
  mkdirSync('public/assets/desk', { recursive: true });
  await Promise.all([['wide', 1600, 900], ['tablet', 1000, 1100], ['phone', 640, 1180]].map(async ([name, w, h]) => {
    const page = await open(w, h);
    for (let i = 0; i < 6; i++) save(`public/assets/desk/${name}-${i}.webp`, await page.evaluate(([i, w, h]) => {
      const c = document.getElementById('c'); window.D ??= (() => { const d = createDesk(c, { still: true }); d.size(w, h, 1); return d; })();
      D.go(i); D.frame(1.1, 1); D.frame(1.1, 1); return c.toDataURL('image/webp', 0.84);
    }, [i, w, h]));
  }));
} else {
  const have = readdirSync('src/content/tools'), page = await open(1200, 900);
  for (const [id, url] of Object.entries(await page.evaluate(() => drawTools()))) if (force || !have.some((f) => new RegExp(`^${id}\\.(webp|png|jpe?g)$`).test(f))) save(`src/content/tools/${id}.webp`, url);
}
await browser.close();
