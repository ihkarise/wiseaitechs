// Copies approved drafts into members.json. A form answer always wins over a draft.
// Run: node scripts/publish-drafts.mjs   (after build-wrapped.mjs, every time)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = 'src/data/wrapped/members.json';
const drafts = JSON.parse(readFileSync('private/members.draft.json', 'utf8'));
const live = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : [];
// Drop drafts published earlier, so taking permission back removes the page.
const members = live.filter(m => !m.fromDraft);
const used = new Set(members.map(m => m.slug));
for (const { permission, ...m } of drafts) {
  if (permission !== true || used.has(m.slug)) continue;
  if (m.name.includes('NAME NEEDED')) { console.error(`${m.slug}: add the real name first.`); process.exit(1); }
  used.add(m.slug);
  members.push({ ...m, fromDraft: true });
}
mkdirSync('src/data/wrapped', { recursive: true });
writeFileSync(OUT, JSON.stringify(members, null, 2) + '\n');
console.log(`${members.length} member pages are ready.`);
