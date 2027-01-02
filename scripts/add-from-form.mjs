// Turns the "Add a tool" and "Add a post" forms on GitHub into website files.
// Used by .github/workflows/add-from-form.yml. Nothing typed in the form is ever run as a command.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import yaml from 'js-yaml';
import sharp from 'sharp';

export class FormError extends Error {}
const TOOLS = 'src/content/tools', SOCIAL = 'src/content/social';
const LABELS = {
  tool: { name: 'Name of the tool', idea: 'Simple idea', picture: 'Picture', status: 'Where is it now?', offer: 'How do doctors get it?', link: 'Link', more: 'More about it', show: 'Show it on the website?', safe: 'Safety check' },
  post: { network: 'Where is the post?', link: 'Link to the post', text: 'One line about it', picture: 'Picture', safe: 'Safety check' },
};
const STATUS = { 'Coming soon': 'soon', 'In testing': 'testing', 'Ready to use': 'ready' };
const OFFER = { 'Not decided yet': '', Free: 'free', 'Paid (shows "Ask for price")': 'paid', 'Custom (made to order)': 'custom' };
const PICTURE = /https:\/\/(?:github\.com\/user-attachments\/assets|user-images\.githubusercontent\.com)\/[\w./-]+/;

/** Reads the answers, in form order, from the text GitHub makes of a form. */
export function readForm(kind, body) {
  const text = `\n${body.replace(/\r\n/g, '\n')}`, out = {};
  let from = 0;
  const marks = [];
  for (const [key, label] of Object.entries(LABELS[kind])) {
    const mark = `\n### ${label}\n`, at = text.indexOf(mark, from);
    if (at < 0) continue;
    marks.push({ key, at, start: at + mark.length }); from = at + mark.length - 1;
  }
  marks.forEach((m, i) => { const v = text.slice(m.start, marks[i + 1]?.at ?? text.length).trim(); out[m.key] = v === '_No response_' ? '' : v; });
  return out;
}

export const slugify = (name) => name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const oneLine = (s) => s.replace(/\s+/g, ' ').trim();
const need = (ok, message) => { if (!ok) throw new FormError(message); };
const checkLink = (link) => { need(/^https:\/\/[^\s<>"]+$/.test(link), 'The link must start with https:// and have no spaces.'); return link; };
const readFile = (file) => { const [, head, ...body] = readFileSync(file, 'utf8').split(/^---\s*$/m); return { data: yaml.load(head) ?? {}, body: body.join('---').trim() }; };
const write = (file, data, body = '') => writeFileSync(file, `---\n${yaml.dump(data, { lineWidth: -1, quotingType: '"', forceQuotes: true })}---\n${body ? `\n${body}\n` : ''}`);

/** Makes the picture a sensible size and drops hidden details such as where a photo was taken. */
async function savePicture(answer, dir, id, get) {
  if (!answer) return false;
  const url = answer.match(PICTURE)?.[0];
  need(url, 'I could not find the picture. Drag the picture file into the Picture box and wait until its name appears there.');
  const res = await get(url);
  need(res.ok, `GitHub did not give me the picture (${res.status}). Please add it once more.`);
  let out;
  try { out = await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer(); }
  catch { throw new FormError('I could not open the picture. Please use a JPG or PNG file.'); }
  for (const f of readdirSync(dir)) if (new RegExp(`^${id}\\.(webp|png|jpe?g|avif)$`, 'i').test(f)) rmSync(`${dir}/${f}`);
  writeFileSync(`${dir}/${id}.webp`, out);
  return true;
}

async function addTool(a, get) {
  const name = oneLine(a.name ?? ''), id = slugify(name);
  need(id, 'Please write the name of the tool in English letters.');
  need(name.length <= 40, 'The name is too long. Keep it under 40 letters.');
  const idea = oneLine(a.idea ?? '');
  need(idea, 'Please write one sentence in "Simple idea".');
  need(idea.length <= 160, `The idea has ${idea.length} letters. Keep it under 160.`);
  need(a.status in STATUS && a.offer in OFFER, 'Please choose an answer in every list.');
  const file = `${TOOLS}/${id}.md`, old = existsSync(file) ? readFile(file) : null;
  // A new tool goes first among the tools that are not on the 3D desk.
  const first = () => Math.min(...readdirSync(TOOLS).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => readFile(`${TOOLS}/${f}`).data).filter((d) => !d.deskObject).map((d) => d.order ?? 50), 61) - 1;
  const data = { ...(old?.data ?? {}), name, idea, status: STATUS[a.status], show: a.show !== 'No, hide it', order: old?.data.order ?? first() };
  if (OFFER[a.offer]) data.offer = OFFER[a.offer]; else if (!old) delete data.offer;
  if (a.link) { const link = checkLink(a.link); if (link !== data.link) delete data.linkText; data.link = link; }
  await savePicture(a.picture, TOOLS, id, get);
  const body = a.more || old?.body || '';
  write(file, data, body);
  const where = body ? `https://wiseaitechs.online/tools/${id}/` : 'https://wiseaitechs.online/tools/';
  return { title: `${old ? 'Update' : 'Add'} the tool ${name}`, message: data.show ? `**${name}** is ${old ? 'updated' : 'added'}. In about 5 minutes you can see it here: ${where}` : `**${name}** is saved and hidden. To show it, send the form again with the same name and choose "Yes".` };
}

async function addPost(a, get, today, number) {
  const network = { Instagram: 'instagram', Facebook: 'facebook' }[a.network];
  need(network, 'Please choose Instagram or Facebook.');
  const text = oneLine(a.text ?? '');
  need(text, 'Please write one line about the post.');
  need(text.length <= 160, `The line has ${text.length} letters. Keep it under 160.`);
  const link = checkLink(a.link ?? '');
  // Editing the same form changes the same post.
  const old = readdirSync(SOCIAL).find((f) => f.endsWith(`-${number}.md`));
  const date = old ? old.slice(0, 10) : today, id = old ? old.slice(0, -3) : `${today}-${network}-${number}`;
  await savePicture(a.picture, SOCIAL, id, get);
  write(`${SOCIAL}/${id}.md`, { network, date, text, link, show: true });
  return { title: `${old ? 'Update' : 'Add'} a post from ${a.network}`, message: 'The post is saved. In about 5 minutes you can see it here: https://wiseaitechs.online/social/' };
}

export async function run({ kind, body, number, today = new Date().toISOString().slice(0, 10), get = fetch }) {
  const a = readForm(kind, body);
  need(/- \[x\]/i.test(a.safe ?? ''), 'Please tick the safety check.');
  return kind === 'tool' ? addTool(a, get) : addPost(a, get, today, number);
}

if (import.meta.filename === process.argv[1]) {
  const { FORM, BODY = '', NUMBER = '0', RESULT = 'result.json' } = process.env;
  try {
    writeFileSync(RESULT, JSON.stringify(await run({ kind: FORM, body: BODY, number: Number(NUMBER) })));
  } catch (e) {
    writeFileSync(RESULT, JSON.stringify({ title: '', message: e instanceof FormError ? `Nothing was changed. ${e.message}\n\nEdit the form above and save it, and I will try again.` : '' }));
    console.error(e); process.exit(1);
  }
}
