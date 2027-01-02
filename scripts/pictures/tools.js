// Draws one picture per tool in the style of the desk. Runs in the browser page that render.mjs opens.
import * as T from 'three';
import { createDesk, kit, tex } from '../../src/desk/scene.js';

const W = 1200, H = 900;
const back = (g) => { const b = g.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.4, W * 0.75); b.addColorStop(0, '#FFFFFF'); b.addColorStop(0.5, '#F3F7FF'); b.addColorStop(1, '#DCE6FF'); g.fillStyle = b; g.fillRect(0, 0, W, H); };
const save = (canvas) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); back(g); g.drawImage(canvas, 0, 0, W, H); return c.toDataURL('image/webp', 0.88); };
const bars = (g, x, y, list, color = '#C9D6F5', h = 16) => list.forEach((w, i) => { g.fillStyle = color; g.beginPath(); g.roundRect(x, y + i * h * 2.4, w, h, h / 2); g.fill(); });
const text = (g, t, x, y, size, color, weight = 700) => { g.fillStyle = color; g.font = `${weight} ${size}px Poppins,sans-serif`; g.fillText(t, x, y); };
const flat = (o) => { o.rotation.x = -Math.PI / 2; return o; };

// Objects that already stand on the desk: same scene, its own camera.
const DESK = {
  'wise-holoscan': [[-1.7, 2.5, 5.9], [-3.05, 1.5, -1.3]],
  'voice-lens': [[2.6, 1.7, 4.6], [1.95, 1.0, 0.1]],
  'whims': [[-0.3, 3.9, 4.6], [-0.9, 0.05, 0.95]],
  'wise-pharmacy': [[5.5, 1.9, 5.2], [4.42, 0.92, 1.5]],
  'medicine-label-maker': [[2.9, 2.5, 3.0], [3.62, 0.5, -0.75]],
};

const STOP = { 'wise-holoscan': 1, 'voice-lens': 2, 'whims': 3, 'wise-pharmacy': 4, 'medicine-label-maker': 5 };

const NEW = {
  'wise-repo'({ s, m, M, add, box, group }) {
    const book = (x, y, z, ry, w, h, d, cover) => {
      const g = group(x, y, z, ry);
      add(g, box(w, 0.07, d, 0.03), cover, 0, 0.035, 0); add(g, box(w, 0.07, d, 0.03), cover, 0, h - 0.035, 0);
      add(g, box(0.1, h, d, 0.04), cover, -w / 2 + 0.04, h / 2, 0); add(g, box(w - 0.16, h - 0.12, d - 0.14, 0.02), M.white, 0.03, h / 2, 0); return g;
    };
    book(0.1, 0, 0, 0.5, 3.3, 0.62, 2.3, M.blue);
    const top = book(0, 0.62, 0, 0.22, 3, 0.8, 2.1, M.red);
    const t = add(top, new T.PlaneGeometry(2.7, 1.8), m(0xffffff, 0.5, 0, { map: tex(1080, 720, (g, w, h) => { g.fillStyle = '#D61F4B'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(40, 40, w - 80, h - 80); g.textAlign = 'center'; text(g, 'Repertory', w / 2, h / 2 + 10, 150, '#fff', 800); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(w / 2 - 120, h / 2 + 70, 240, 12, 6); g.fill(); }) }), 0.03, 0.803, 0); flat(t).castShadow = false;
    ['Mind', 'Head', 'Chest', 'Skin', 'Sleep'].forEach((n, i) => { const f = add(top, box(0.3, 0.2, 0.3, 0.03), [M.glowless, M.blue, M.white, M.blue, M.glowless][i], 1.52, 0.14 + i * 0.13, -0.74 + i * 0.37); f.scale.y = 0.4; });
  },
  'wise-camera'({ m, M, add, box, cyl, group }) {
    const g = group(0, 0, 0, -0.42);
    add(g, box(2.7, 1.7, 0.95, 0.2), M.blue, 0, 0.95, 0); add(g, box(2.72, 0.3, 0.97, 0.08), M.white, 0, 1.5, 0); add(g, box(1, 0.42, 0.7, 0.12), M.blue, 0, 1.92, 0);
    for (const [r, d, mat, z] of [[0.74, 0.3, M.steel, 0.55], [0.67, 0.34, M.navy, 0.7], [0.69, 0.07, M.red, 0.78], [0.5, 0.06, M.dark, 0.87]]) add(g, cyl(r, r, d, 64), mat, 0, 0.9, z).rotation.x = Math.PI / 2;
    const glass = add(g, new T.SphereGeometry(0.46, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), m(0x1b3f9f, 0.05, 0.3), 0, 0.9, 0.84); glass.rotation.x = Math.PI / 2; glass.scale.y = 0.35;
    add(g, cyl(0.17, 0.17, 0.16, 40), M.red, -0.95, 1.86, 0); add(g, cyl(0.2, 0.2, 0.12, 40), M.steel, 0.95, 1.84, 0); add(g, box(0.34, 0.2, 0.06, 0.03), M.glow, 0.98, 1.5, 0.48);
    // two prints of the same view: before and after
    [[-2.05, 0.75, 0.5, '#9FB9F2'], [1.95, 1.0, -0.45, '#F2A7B9']].forEach(([x, z, ry, c]) => { const p = group(x, 0.02, z, ry); flat(add(p, new T.PlaneGeometry(1.15, 1.4), m(0xffffff, 0.8, 0, { map: tex(460, 560, (q, w, h) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); q.fillStyle = '#EAF0FF'; q.fillRect(28, 28, w - 56, h - 150); q.fillStyle = c; q.beginPath(); q.arc(w / 2, 200, 74, 0, 7); q.fill(); q.beginPath(); q.ellipse(w / 2, 420, 140, 120, 0, Math.PI, 0); q.fill(); q.fillStyle = '#fff'; q.fillRect(0, h - 122, w, 122); q.textAlign = 'center'; text(q, x < 0 ? 'Before' : 'After', w / 2, h - 46, 54, '#101828', 600); }) }), 0, 0.01, 0)); });
  },
  'wise-evidence'({ m, M, add, box, cyl, group }) {
    const paper = (x, y, z, ry, draw) => { const g = group(x, y, z, ry); add(g, box(2.1, 0.05, 2.8, 0.01), M.white, 0, 0.025, 0); const p = flat(add(g, new T.PlaneGeometry(2.06, 2.76), m(0xffffff, 0.9, 0, { map: tex(824, 1104, (q, w, h) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); draw(q, w, h); }) }), 0, 0.052, 0)); p.castShadow = false; };
    paper(-1.25, 0, -0.1, 0.28, (q) => { text(q, 'Study A', 70, 130, 74, '#243E8F'); bars(q, 70, 190, [660, 600, 680, 420]); q.fillStyle = '#D61F4B'; [180, 300, 240, 380].forEach((h, i) => { q.fillStyle = i === 3 ? '#D61F4B' : '#3B82F6'; q.beginPath(); q.roundRect(90 + i * 165, 920 - h, 110, h, 14); q.fill(); }); });
    paper(0.75, 0.05, 0.1, -0.12, (q) => { text(q, 'Study B', 70, 130, 74, '#243E8F'); bars(q, 70, 190, [680, 620, 660, 690, 500, 640, 600]); q.strokeStyle = '#3B82F6'; q.lineWidth = 16; q.lineJoin = q.lineCap = 'round'; q.beginPath(); [[90, 900], [250, 800], [400, 850], [560, 690], [730, 620]].forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.stroke(); });
    const g = group(0.55, 0.62, 0.25, 0.7); g.rotation.z = 0.05; g.rotation.x = 0.16;
    add(g, new T.TorusGeometry(0.82, 0.1, 20, 72), M.red).rotation.x = Math.PI / 2;
    const gl = add(g, cyl(0.8, 0.8, 0.04, 64), new T.MeshPhysicalMaterial({ color: 0xdbe8ff, roughness: 0.02, transparent: true, opacity: 0.35 })); gl.castShadow = false;
    add(g, cyl(0.1, 0.12, 1.5, 32), M.blue, 1.62, 0, 0).rotation.z = Math.PI / 2; add(g, cyl(0.13, 0.13, 0.16, 32), M.steel, 0.95, 0, 0).rotation.z = Math.PI / 2;
  },
  'wise-bills'({ m, M, add, box, cyl, group }) {
    const b = group(-0.75, 0, 0.1, 0.2); add(b, box(2.35, 0.1, 3, 0.05), M.blue, 0, 0.05, 0);
    const p = flat(add(b, new T.PlaneGeometry(2.05, 2.62), m(0xffffff, 0.9, 0, { map: tex(820, 1048, (q, w, h) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); text(q, 'Bill', 70, 180, 120, '#243E8F', 800); q.fillStyle = '#E2E8F6'; q.fillRect(70, 230, w - 140, 4); [300, 380, 260, 340].forEach((v, i) => { bars(q, 70, 290 + i * 100, [v], '#C9D6F5', 28); bars(q, w - 200, 290 + i * 100, [130], '#8FA9E6', 28); }); q.fillStyle = '#D61F4B'; q.beginPath(); q.roundRect(70, 740, w - 140, 150, 30); q.fill(); text(q, 'Total', 120, 838, 68, '#fff'); bars(q, w - 300, 796, [170], '#fff', 36); }) }), 0, 0.103, 0.1)); p.castShadow = false;
    add(b, box(0.9, 0.16, 0.3, 0.06), M.steel, 0, 0.16, -1.34);
    const c = group(1.5, 0, 0.3, -0.25); add(c, box(1.35, 0.26, 2, 0.1), M.white, 0, 0.13, 0); add(c, box(1.1, 0.05, 0.4, 0.02), M.navy, 0, 0.27, -0.68);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) add(c, box(0.28, 0.12, 0.25, 0.05), y === 3 && x === 2 ? M.red : M.blue, -0.37 + x * 0.37, 0.3, -0.25 + y * 0.34);
    for (let i = 0; i < 4; i++) add(group(1.35, 0, -1.45), cyl(0.3, 0.3, 0.09, 48), i % 2 ? M.steel : M.white, 0, 0.045 + i * 0.1, 0);
  },
  'wise-bloom'({ m, M, add, cyl, group }) {
    const pot = group(0, 0, 0); add(pot, cyl(0.85, 0.62, 1.05, 56), M.blue, 0, 0.52, 0); add(pot, cyl(0.92, 0.92, 0.2, 56), M.white, 0, 1.05, 0); add(pot, cyl(0.8, 0.8, 0.02, 40), m(0x4a3226, 0.95), 0, 1.155, 0);
    const stem = (pts) => add(pot, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 40, 0.055, 12), M.leaf);
    stem([[-0.1, 1.1, 0], [-0.25, 1.8, 0], [-0.45, 2.55, 0.1]]); stem([[0.15, 1.1, 0], [0.45, 1.5, 0.05], [0.85, 1.85, 0.2]]);
    const flower = (x, y, z, k, petal, rx, rz) => { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(k); g.rotation.set(rx, 0, rz); pot.add(g); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, e = add(g, new T.SphereGeometry(0.34, 28, 20), petal, Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0); e.scale.set(1.15, 0.62, 0.3); e.rotation.z = a; } add(g, new T.SphereGeometry(0.3, 32, 24), M.white, 0, 0, 0.08).scale.z = 0.6; };
    flower(-0.45, 2.65, 0.18, 1, M.red, -0.15, 0.1); flower(0.9, 1.95, 0.3, 0.55, m(0xf08aa3, 0.5), -0.2, -0.2);
    for (const [x, y, z, r, k] of [[-0.62, 1.7, 0.1, 0.9, 1], [0.08, 2.05, 0.05, -0.8, 0.9], [0.95, 1.42, 0.1, -1.1, 0.75], [-0.5, 1.3, 0.35, 1.25, 0.8]]) { const l = add(pot, new T.SphereGeometry(0.34, 24, 16), M.leaf, x, y, z); l.scale.set(0.45 * k, 1.25 * k, 0.16); l.rotation.z = r; }
  },
  'wise-pms'({ m, M, add, box, cyl, group }) {
    const g = group(-0.25, 0, 0, 0.18); add(g, box(1.3, 0.08, 0.8, 0.04), M.steel, 0, 0.04, -0.1); add(g, box(0.3, 0.7, 0.14, 0.04), M.steel, 0, 0.4, -0.2); add(g, box(3.5, 2.2, 0.14, 0.08), M.navy, 0, 1.75, -0.1);
    const sc = add(g, new T.PlaneGeometry(3.32, 2.02), new T.MeshBasicMaterial({ toneMapped: false, map: tex(1328, 808, (q, w, h) => { q.fillStyle = '#F8FAFC'; q.fillRect(0, 0, w, h); q.fillStyle = '#243E8F'; q.fillRect(0, 0, 250, h); bars(q, 40, 60, [170, 120, 150, 110], '#7F98DA', 22); text(q, 'Patient records', 300, 110, 62, '#101828');
      for (let i = 0; i < 4; i++) { const y = 160 + i * 150; q.fillStyle = '#fff'; q.strokeStyle = '#D0D5DD'; q.lineWidth = 3; q.beginPath(); q.roundRect(300, y, w - 350, 124, 22); q.fill(); q.stroke(); q.fillStyle = ['#CDDCFF', '#F9C9D5', '#CDDCFF', '#DDE6FF'][i]; q.beginPath(); q.arc(370, y + 62, 36, 0, 7); q.fill(); bars(q, 436, y + 34, [300 - i * 30, 190 + i * 24], '#B9C7EA', 20); q.fillStyle = i === 1 ? '#D61F4B' : '#3B82F6'; q.beginPath(); q.roundRect(w - 250, y + 38, 160, 48, 24); q.fill(); } }) }), 0, 1.75, -0.025); sc.castShadow = false;
    const k = group(2.0, 0, 0.75, -0.3); add(k, box(0.86, 0.72, 0.4, 0.1), M.red, 0, 0.36, 0); const a = add(k, new T.TorusGeometry(0.27, 0.07, 16, 40, Math.PI), M.steel, 0, 0.84, 0); add(k, cyl(0.07, 0.07, 0.2, 20), M.steel, -0.27, 0.76, 0); add(k, cyl(0.07, 0.07, 0.2, 20), M.steel, 0.27, 0.76, 0); add(k, cyl(0.09, 0.09, 0.03, 24), M.white, 0, 0.4, 0.2).rotation.x = Math.PI / 2;
    add(group(-0.3, 0, 1.2, 0.18), box(2.2, 0.1, 0.7, 0.05), M.white, 0, 0.05, 0);
  },
  'pilfil-counter'({ m, M, add, box, cyl, group }) {
    const b = group(-1.35, 0, -0.35, 0.3); add(b, cyl(0.72, 0.72, 1.7, 56), m(0x5f86e0, 0.15, 0), 0, 0.85, 0); add(b, cyl(0.735, 0.735, 0.85, 56, 1), M.white, 0, 0.85, 0); add(b, cyl(0.6, 0.72, 0.18, 56), m(0x5f86e0, 0.15, 0), 0, 1.78, 0); add(b, cyl(0.62, 0.62, 0.42, 56), M.red, 0, 2.05, 0); add(b, box(0.5, 0.12, 0.05, 0.02), M.blue, 0, 1.0, 0.73);
    const t = group(0.95, 0, 0.35, -0.14); add(t, box(2.6, 0.12, 2.1, 0.06), M.steel, 0, 0.06, 0); const pill = new T.SphereGeometry(0.135, 28, 20);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) add(t, pill, y === 0 && x === 5 ? M.red : M.white, -0.97 + x * 0.39, 0.22, -0.74 + y * 0.37);
    for (const [x, z] of [[-1.0, 1.25], [-0.62, 1.55], [-1.5, 1.4]]) add(group(x, 0, z), pill, M.white, 0, 0.13, 0);
  },
};
const CAM = { 'wise-repo': [[1.5, 4.1, 5.6], [0.05, 0.55, 0]], 'wise-camera': [[-0.2, 2.9, 7.0], [0, 0.85, 0.1]], 'wise-evidence': [[0.3, 5.2, 4.9], [-0.1, 0.1, 0.1]], 'wise-bills': [[0.5, 5.2, 4.8], [0.1, 0.05, 0]], 'wise-bloom': [[0.5, 3.0, 7.4], [0.05, 1.65, 0]], 'wise-pms': [[1.0, 2.7, 6.9], [0.1, 1.3, 0]], 'pilfil-counter': [[0.5, 4.2, 6.4], [-0.1, 0.75, 0.1]] };

export function drawTools() {
  const out = {}, cv = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const c = cv(), d = createDesk(c, { still: true }); d.size(W, H, 1); d.frame(1.1, 1); d.frame(1.1, 1);
  for (const [id, [pos, look]] of Object.entries(DESK)) { const obj = d.hot[STOP[id] - 1]; d.s.children.filter((o) => o.isGroup).forEach((o, i) => { o.visible = i === 0 || o === obj; }); d.cam.clearViewOffset(); d.cam.position.set(...pos); d.cam.lookAt(...look); d.r.render(d.s, d.cam); out[id] = save(c); }
  for (const [id, draw] of Object.entries(NEW)) {
    const c = cv(), k = kit(c, true); k.M.glowless = k.m(0x8fb0f3, 0.5);
    k.r.setSize(W, H, false); k.cam.aspect = W / H; k.cam.fov = 34; k.cam.updateProjectionMatrix();
    k.add(k.group(0, 0, 0), new T.BoxGeometry(40, 0.4, 7.4), k.M.top, 0, -0.2, 0); draw(k);
    k.cam.position.set(...CAM[id][0]); k.cam.lookAt(...CAM[id][1]); k.r.render(k.s, k.cam); out[id] = save(c); k.r.dispose();
  }
  return out;
}
window.drawTools = drawTools; window.createDesk = createDesk;
