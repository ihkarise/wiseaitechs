// Turns the private Google Form export into the public members.json.
// Run: node scripts/build-wrapped.mjs private/wrapped-responses.csv
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const OUT = 'src/data/wrapped/members.json';
const TITLES = {
  'AI images': ['The Designer', 'You turned blank prompts into finished visuals.'],
  'AI video': ['The Director', 'You made ideas move.'],
  'Video editing': ['The Editor', 'You made every clip sharper.'],
  'Presentations': ['The Presenter', 'Your slides did the talking.'],
  'Carousels and social posts': ['The Storyteller', 'You made people stop and read.'],
  'Everyday AI assistant': ['The Organiser', 'You made AI your daily colleague.'],
  'Building small tools': ['The Toolmaker', 'You turned problems into tools.'],
  'Just getting started': ['The Explorer', 'You opened the door. That is the hardest step.'],
};

function parseCsv(text) {
  const rows = [[]];
  let cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows.at(-1).push(cell);
  const [head, ...body] = rows.filter(r => r.some(v => v.trim()));
  const keys = head.map(h => h.trim());
  return body.map(r => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}

const file = process.argv[2];
if (!file) { console.error('Give the CSV path.'); process.exit(1); }
const rows = parseCsv(readFileSync(file, 'utf8'));
const need = ['Name to show', 'Permission', 'Main AI skill', 'Lives joined', 'Made 1', 'Made 2', 'Made 3', 'Place', 'Goal for 2027', 'Approved', 'Slug'];
const missing = need.filter(k => !(k in (rows[0] ?? {})));
if (missing.length) { console.error('Missing columns: ' + missing.join(', ')); process.exit(1); }

const problems = [], seen = new Set(), members = [];
rows.forEach((r, i) => {
  // Both are required: the member's own permission, and Jasmine's check.
  if (!r.Permission.startsWith('Yes') || r.Approved.toLowerCase() !== 'yes') return;
  const at = `Row ${i + 2}`;
  const slug = (r.Slug || r['Name to show']).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return problems.push(`${at}: type a Slug in English letters.`);
  if (seen.has(slug)) return problems.push(`${at}: "${slug}" is used twice. Type a different Slug.`);
  seen.add(slug);
  const t = TITLES[r['Main AI skill']];
  if (!t) return problems.push(`${at}: unknown skill "${r['Main AI skill']}".`);
  const made = [r['Made 1'], r['Made 2'], r['Made 3']].filter(Boolean);
  const all = [r['Name to show'], r.Place, r['Goal for 2027'], r.Moment ?? '', ...made].join(' ');
  if (/(\d[\s-]?){8,}|\S+@\S+\.\S+/.test(all)) return problems.push(`${at}: looks like a phone number or email. Remove it.`);
  members.push({
    slug, name: r['Name to show'], place: r.Place, skill: r['Main AI skill'],
    title: t[0], why: t[1], made, goal: r['Goal for 2027'],
    moment: r.Moment ?? '', // optional column, written by Jasmine
    lives: r['Lives joined'].split(',').map(s => s.trim()).filter(s => s && s !== 'None yet'),
  });
});
if (problems.length) { console.error(problems.join('\n') + '\nNothing was written.'); process.exit(1); }
mkdirSync('src/data/wrapped', { recursive: true });
writeFileSync(OUT, JSON.stringify(members, null, 2) + '\n');
console.log(`${members.length} of ${rows.length} responses written to ${OUT}`);
