// Runs the forms against a temporary copy of the content folders. npm run test:forms
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { readForm, run } from './add-from-form.mjs';

const home = process.cwd(); let dir;
before(() => { dir = mkdtempSync(join(tmpdir(), 'forms-')); cpSync('src/content', join(dir, 'src/content'), { recursive: true }); process.chdir(dir); });
after(() => { process.chdir(home); rmSync(dir, { recursive: true }); });

const form = (o) => Object.entries({ 'Name of the tool': 'Wise Token', 'Simple idea': 'Gives every patient a token number.', Picture: '_No response_', 'Where is it now?': 'In testing', 'How do doctors get it?': 'Free', Link: '_No response_', 'More about it': '_No response_', 'Show it on the website?': 'Yes', 'Safety check': '- [X] ok', ...o }).map(([k, v]) => `### ${k}\n\n${v}`).join('\n\n');
const post = (o) => Object.entries({ 'Where is the post?': 'Instagram', 'Link to the post': 'https://www.instagram.com/p/abc/', 'One line about it': 'A new carousel', Picture: '_No response_', 'Safety check': '- [x] ok', ...o }).map(([k, v]) => `### ${k}\n\n${v}`).join('\n\n');
const tool = (o, get) => run({ kind: 'tool', body: form(o), number: 7, get });
const file = (id) => readFileSync(`src/content/tools/${id}.md`, 'utf8');
const IMG = '<img width="10" alt="a" src="https://github.com/user-attachments/assets/0a-1b" />';
const photo = async () => new Response(await sharp({ create: { width: 3000, height: 2000, channels: 3, background: '#243E8F' } }).withExif({ IFD3: { GPSLatitude: '9/1 35/1 0/1' } }).jpeg().toBuffer());

test('adds a new tool, first in the list', async () => {
  const r = await tool({});
  assert.match(r.message, /Wise Token.*added/); assert.match(file('wise-token'), /status: "testing"/); assert.match(file('wise-token'), /offer: "free"/); assert.match(file('wise-token'), /order: 59/);
});
test('saves the picture smaller, without the place it was taken', async () => {
  await tool({ Picture: IMG }, photo);
  const m = await sharp('src/content/tools/wise-token.webp').metadata();
  assert.equal(m.width, 1600); assert.equal(m.exif, undefined);
});
test('the same name changes the tool and keeps what was left empty', async () => {
  const r = await tool({ 'Name of the tool': 'WHIMS', 'Simple idea': 'New idea', 'How do doctors get it?': 'Not decided yet', 'Where is it now?': 'Ready to use' });
  assert.match(r.message, /updated/); const f = file('whims');
  assert.match(f, /New idea/); assert.match(f, /deskObject: "register"/); assert.match(f, /offer: "paid"/); assert.match(f, /WHIMS replaces paper registers/); assert.match(f, /order: 30/);
});
test('can hide a tool', async () => { await tool({ 'Show it on the website?': 'No, hide it' }); assert.match(file('wise-token'), /show: false/); });
test('special characters stay plain text', async () => {
  await tool({ 'Name of the tool': 'Dr. "X" & $(rm)', 'Simple idea': 'a: "b" # c --- <script>', 'More about it': 'One\n\n### Link\n\nnot a field' });
  const f = file('dr-x-and-rm'); assert.match(f, /name: "Dr\. \\"X\\" & \$\(rm\)"/); assert.ok(!existsSync('src/content/tools/rm.md'));
});
test('explains mistakes in plain words', async () => {
  await assert.rejects(tool({ 'Simple idea': 'x'.repeat(161) }), /161 letters/);
  await assert.rejects(tool({ Link: 'www.example.com' }), /https/);
  await assert.rejects(tool({ Link: 'javascript:alert(1)' }), /https/);
  await assert.rejects(tool({ Picture: 'https://evil.example/a.png' }), /could not find the picture/);
  await assert.rejects(tool({ Picture: IMG }, async () => new Response('not a picture')), /JPG or PNG/);
  await assert.rejects(tool({ 'Safety check': '- [ ] ok' }), /safety check/);
});
test('adds a post, and editing the same form changes the same post', async () => {
  const go = (o, today) => run({ kind: 'post', body: post(o), number: 12, today });
  await go({}, '2027-01-05'); await go({ 'One line about it': 'Changed' }, '2027-01-09');
  const files = readdirSync('src/content/social').filter((f) => f.includes('-12.')); assert.deepEqual(files, ['2027-01-05-instagram-12.md']);
  assert.match(readFileSync(`src/content/social/${files[0]}`, 'utf8'), /Changed/);
});
test('reads answers with Windows line ends', () => assert.equal(readForm('tool', form({}).replace(/\n/g, '\r\n')).name, 'Wise Token'));
