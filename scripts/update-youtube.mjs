// Saves the newest live sessions and videos of the WiseAitechs YouTube channel for the website.
// Runs by itself: .github/workflows/update-youtube.yml. By hand: npm run update:youtube
// It reads the public channel page. If YouTube does not answer, or changes that page,
// the list already on the website stays as it is.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const CHANNEL = 'UCf6sUDWZn2FeSpD_X7IBLmg';
const DIR = 'src/data/youtube', FILE = `${DIR}/latest.json`;
const KEEP = { lives: 3, videos: 6 };

function* walk(node) {
  if (!node || typeof node !== 'object') return;
  yield node;
  for (const child of Object.values(node)) yield* walk(child);
}

export function readList(html) {
  const data = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!data) throw new Error('YouTube sent a page without a video list.');
  const list = [];
  for (const { lockupViewModel: v } of walk(JSON.parse(data[1]))) {
    if (!v || !/^[\w-]{11}$/.test(v.contentId ?? '')) continue;
    const title = v.metadata?.lockupMetadataViewModel?.title?.content?.trim();
    const badges = [...walk(v.contentImage)].map((n) => n.thumbnailBadgeViewModel?.text).filter(Boolean);
    // Only finished videos have a length. Planned sessions come from the events list instead.
    const length = badges.find((b) => /^\d+(:\d\d)+$/.test(b)) ?? '';
    // Two recordings with the same title show once, the newest.
    if (title && length && !list.some((x) => x.title === title)) list.push({ id: v.contentId, title, length });
  }
  if (!list.length) throw new Error('YouTube sent an empty video list.');
  return list;
}

const get = async (url) => {
  const res = await fetch(url, { headers: { 'Accept-Language': 'en' }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res;
};

async function thumbnail(id) {
  for (const size of ['hq720', 'hqdefault']) {
    try { return Buffer.from(await (await get(`https://i.ytimg.com/vi/${id}/${size}.jpg`)).arrayBuffer()); } catch { /* try the smaller one */ }
  }
  throw new Error(`No picture for video ${id}.`);
}

if (import.meta.filename === process.argv[1]) {
  try {
    const tab = async (name) => readList(await (await get(`https://www.youtube.com/channel/${CHANNEL}/${name}`)).text());
    const [streams, uploads] = await Promise.all([tab('streams'), tab('videos')]);
    const next = { lives: streams.slice(0, KEEP.lives), videos: uploads.slice(0, KEEP.videos) };
    const json = JSON.stringify(next, null, 2) + '\n';
    const ids = new Set([...next.lives, ...next.videos].map((v) => v.id));
    if (existsSync(FILE) && readFileSync(FILE, 'utf8') === json) {
      console.log('Nothing new on YouTube.');
    } else {
      mkdirSync(DIR, { recursive: true });
      const missing = [...ids].filter((id) => !existsSync(`${DIR}/${id}.jpg`));
      const files = await Promise.all(missing.map(async (id) => [id, await thumbnail(id)]));
      for (const [id, data] of files) writeFileSync(`${DIR}/${id}.jpg`, data);
      for (const f of readdirSync(DIR)) if (f.endsWith('.jpg') && !ids.has(f.slice(0, -4))) rmSync(`${DIR}/${f}`);
      writeFileSync(FILE, json);
      console.log(`Saved: ${next.lives[0].title}`);
    }
  } catch (e) {
    console.error(`::warning::YouTube was not updated, the old list stays. ${e.message}`);
  }
}
