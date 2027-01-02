// The 3D clinic desk. Built from simple shapes, so there are no model files to download.
// After changing it, redraw the still pictures: npm run generate:desk
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const C = { white: 0xf7f9ff, soft: 0xdfe8ff, blue: 0x243e8f, dark: 0x1a2c66, navy: 0x101828, glow: 0x3b82f6, red: 0xd61f4b, leaf: 0x2f9e5b };

// camera per stop: [position, look-at]. 0 = whole desk.
const WIDE = [
  [[0.5, 6.6, 15.6], [0.1, 0.55, 0]],
  [[-1.4, 2.7, 4.3], [-3.05, 1.55, -1.3]],
  [[2.5, 1.9, 4.7], [1.75, 1.05, 0.1]],
  [[-0.9, 4.1, 4.5], [-1.0, 0.35, 1.0]],
  [[5.3, 2.0, 5.3], [4.4, 0.95, 1.5]],
  [[3.25, 2.5, 2.75], [3.68, 0.55, -0.85]],
];

export function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

// Renderer, room light, brand materials and shape helpers. Also used by scripts/pictures.
export function kit(canvas, still) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: still });
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  const s = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 60);
  const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.55;
  const sun = new T.DirectionalLight(0xffffff, 2.5); sun.position.set(-4.5, 8.5, 5.5); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 1, far: 22 }); s.add(sun);
  const rim = new T.DirectionalLight(0x8fb4ff, 1.1); rim.position.set(6, 3, -5); s.add(rim);

  const m = (color, rough = 0.55, metal = 0, x = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...x });
  const M = { white: m(C.white), soft: m(C.soft), blue: m(C.blue, 0.4), dark: m(C.dark, 0.45), navy: m(C.navy, 0.35), red: m(C.red, 0.4),
    glow: m(C.glow, 0.4, 0, { emissive: C.glow, emissiveIntensity: 1.3 }), steel: m(0xc9d4ea, 0.25, 0.85), leaf: m(C.leaf, 0.7), top: m(0x2d4ca8, 0.5), frame: m(0x243e8f, 0.45), sky: m(0xcfdeff, 0.8) };
  const add = (g, geo, mat, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const box = (w, h, d, rad = 0.06) => new RoundedBoxGeometry(w, h, d, 4, Math.min(rad, w / 2.01, h / 2.01, d / 2.01));
  const cyl = (a, b, h, n = 40) => new T.CylinderGeometry(a, b, h, n);
  const group = (x, y, z, ry = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; s.add(g); return g; };
  return { r, s, cam, m, M, add, box, cyl, group };
}

export function createDesk(canvas, { still = false } = {}) {
  const { r, s, cam, m, M, add, box, cyl, group } = kit(canvas, still);
  const hot = [];

  // desk
  const desk = group(0, 0, 0);
  add(desk, box(11.2, 0.36, 5.7, 0.16), M.top, 0, -0.18, 0);
  add(desk, box(10.6, 0.5, 5.1, 0.1), M.dark, 0, -0.58, 0);
  for (const x of [-4.9, 4.9]) for (const z of [-2.2, 2.2]) add(desk, cyl(0.13, 0.09, 3), M.dark, x, -2.3, z);
  add(desk, box(4.5, 0.03, 2.5, 0.015), m(0xbfd2ff, 0.9), -0.9, 0.015, 1.05); // desk mat

  // 1 medicine shelf
  const shelf = group(-3.1, 0, -1.3, 0.12); shelf.userData.stop = 1; hot.push(shelf);
  add(shelf, box(3.3, 3.1, 0.06, 0.03), M.sky, 0, 1.58, -0.42);
  for (const x of [-1.66, 1.66]) add(shelf, box(0.1, 3.2, 0.95, 0.04), M.frame, x, 1.6, 0);
  for (const y of [0.06, 1.07, 2.08, 3.16]) add(shelf, box(3.34, 0.1, 0.95, 0.04), M.frame, 0, y, 0);
  const caps = [M.white, M.red, M.white, M.blue, M.white], body = [m(0x7ea3ee, 0.18), m(0xb8cdfa, 0.18), m(0x4a6fd0, 0.18), m(0x8fb0f3, 0.18)];
  const bG = cyl(0.14, 0.14, 0.5, 28), cG = cyl(0.1, 0.1, 0.14, 24), lG = new T.CylinderGeometry(0.143, 0.143, 0.24, 28, 1, true);
  const lab = m(0xffffff, 0.8, 0, { map: tex(256, 64, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#243E8F'; g.fillRect(0, 8, w, 10); g.fillStyle = '#9fb2dd'; for (let i = 0; i < 4; i++) { g.fillRect(i * 64 + 10, 28, 44, 7); g.fillRect(i * 64 + 10, 42, 28, 6); } }) });
  let k = 0;
  for (const y of [0.11, 1.12, 2.13]) for (let i = 0; i < 8; i++) {
    k++; if (k === 6 || k === 19) continue;
    const b = new T.Group(); b.position.set(-1.36 + i * 0.39, y, 0.1 + ((k * 7) % 3) * 0.04); b.scale.setScalar(0.94 + ((k * 5) % 4) * 0.055); b.rotation.y = k; shelf.add(b);
    add(b, bG, body[k % 4], 0, 0.25, 0); add(b, lG, lab, 0, 0.25, 0); add(b, cG, caps[(k * 3) % 5], 0, 0.57, 0);
  }
  const lit = new T.MeshBasicMaterial({ color: 0x4f9bff, toneMapped: false }); const scan = new T.Group(); scan.position.set(0.18, 1.5, 0.62); shelf.add(scan);
  for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const a = add(scan, box(0.3, 0.06, 0.06, 0.025), lit, x * 0.64, y * 0.44, 0), b = add(scan, box(0.06, 0.3, 0.06, 0.025), lit, x * 0.75, y * 0.33, 0); a.castShadow = b.castShadow = false;
  }
  const beam = add(scan, new T.PlaneGeometry(1.46, 0.05), new T.MeshBasicMaterial({ color: 0x4f9bff, toneMapped: false, transparent: true, opacity: 0.85 }), 0, 0, 0); beam.castShadow = false;

  // 2 microphone
  const mic = group(1.45, 0, 0.1, -0.15); mic.userData.stop = 2; hot.push(mic);
  add(mic, cyl(0.5, 0.56, 0.12, 56), M.navy, 0, 0.06, 0); add(mic, cyl(0.055, 0.055, 0.95), M.steel, 0, 0.55, 0);
  const head = new T.Group(); head.position.set(0, 1.38, 0.04); head.rotation.x = 0.22; mic.add(head);
  add(head, new T.CapsuleGeometry(0.34, 0.42, 12, 40), M.red); add(head, cyl(0.355, 0.355, 0.07, 48), M.white, 0, -0.12, 0);
  const ringG = new T.TorusGeometry(0.343, 0.011, 8, 48); for (let i = 0; i < 6; i++) { const q = add(head, ringG, M.steel, 0, 0 + i * 0.065, 0); q.rotation.x = Math.PI / 2; }
  add(mic, box(0.95, 0.07, 0.12, 0.03), M.steel, 0, 1.0, 0);
  for (const x of [-0.45, 0.45]) add(mic, box(0.07, 0.5, 0.12, 0.03), M.steel, x, 1.22, 0);
  const bars = []; for (let i = 0; i < 9; i++) { const b = add(mic, new T.CapsuleGeometry(0.032, 0.36, 6, 12), i === 4 ? M.red : lit, 0.78 + i * 0.13, 1.38, 0.05); b.castShadow = false; bars.push(b); }

  // 3 appointment register
  const book = group(-1.0, 0.03, 1.05, 0.06); book.userData.stop = 3; hot.push(book);
  add(book, box(2.74, 0.07, 1.88, 0.03), M.red, 0, 0.035, 0);
  const page = (left) => m(0xffffff, 0.9, 0, { map: tex(640, 860, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#243E8F'; g.font = '700 46px Poppins,sans-serif'; g.fillText(left ? 'Appointments' : 'Follow-ups', 44, 84);
    g.font = '600 30px Poppins,sans-serif'; const ts = left ? ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'] : ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30', '7:00'];
    ts.forEach((t, i) => { const y = 168 + i * 96; g.fillStyle = '#e2e8f6'; g.fillRect(44, y + 40, w - 88, 3); g.fillStyle = '#475467'; g.fillText(t, 44, y + 12);
      const on = (i * 3 + (left ? 0 : 1)) % 4; if (on < 3) { g.fillStyle = ['#cddcff', '#3B82F6', '#f9c9d5'][on]; g.beginPath(); g.roundRect(150, y - 24, [300, 400, 240][on], 50, 12); g.fill(); } }); }) });
  for (const k of [-1, 1]) { const g = new T.Group(); g.position.set(k * 0.645, 0.1, 0); g.rotation.z = k * 0.03; book.add(g); add(g, box(1.26, 0.1, 1.68, 0.03), M.white); const p = add(g, new T.PlaneGeometry(1.2, 1.62), page(k < 0), 0, 0.053, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; }
  add(book, box(0.07, 0.012, 2.05, 0.005), M.red, 0.02, 0.155, 0.16);
  const pen = new T.Group(); pen.position.set(1.62, 0.07, 0.1); pen.rotation.y = 0.25; book.add(pen);
  add(pen, cyl(0.045, 0.045, 1.05, 20), M.navy).rotation.x = Math.PI / 2; add(pen, new T.ConeGeometry(0.045, 0.15, 20), M.steel, 0, 0, 0.6).rotation.x = Math.PI / 2; add(pen, cyl(0.048, 0.048, 0.1, 20), M.red, 0, 0, -0.48).rotation.x = Math.PI / 2;

  // 4 phone on a stand
  const phone = group(4.4, 0, 1.5, 0.05); phone.userData.stop = 4; hot.push(phone);
  add(phone, box(0.85, 0.08, 0.7, 0.03), M.steel, 0, 0.04, -0.05);
  const ph = new T.Group(); ph.position.set(0, 0.96, 0); ph.rotation.x = -0.22; phone.add(ph);
  add(ph, box(0.93, 1.82, 0.1, 0.05), M.navy); add(phone, box(0.3, 0.9, 0.06, 0.03), M.steel, 0, 0.45, -0.2).rotation.x = -0.22;
  const scr = add(ph, new T.PlaneGeometry(0.85, 1.72), new T.MeshBasicMaterial({ toneMapped: false, map: tex(510, 1032, (g, w, h) => {
    g.fillStyle = '#F8FAFC'; g.fillRect(0, 0, w, h); g.fillStyle = '#243E8F'; g.fillRect(0, 0, w, 190); g.fillStyle = '#fff'; g.font = '700 50px Poppins,sans-serif'; g.fillText('Low stock', 36, 132);
    [['Arnica 30', '4 left', 1], ['Nux vom 200', '6 left', 1], ['Bryonia 30', '11 left', 0], ['Belladonna 30', '12 left', 0]].forEach(([a, b, q], i) => { const y = 226 + i * 152;
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(26, y, w - 52, 130, 22); g.fill(); g.strokeStyle = '#D0D5DD'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#101828'; g.font = '600 36px Poppins,sans-serif'; g.fillText(a, 52, y + 56); g.fillStyle = q ? '#D61F4B' : '#475467'; g.font = '600 30px Poppins,sans-serif'; g.fillText(b, 52, y + 102); });
    g.fillStyle = '#D61F4B'; g.beginPath(); g.roundRect(26, 862, w - 52, 110, 55); g.fill(); g.fillStyle = '#fff'; g.font = '700 38px Poppins,sans-serif'; g.textAlign = 'center'; g.fillText('Make order list', w / 2, 930); }) }), 0, 0, 0.052); scr.castShadow = false;

  // 5 label printer
  const pr = group(3.75, 0, -1.15, -0.28); pr.userData.stop = 5; hot.push(pr);
  add(pr, box(1.7, 1.05, 1.35, 0.2), M.white, 0, 0.55, 0); add(pr, box(1.72, 0.16, 1.37, 0.05), M.red, 0, 0.34, 0); add(pr, box(1.2, 0.07, 0.06, 0.02), M.navy, 0, 0.66, 0.67);
  add(pr, cyl(0.07, 0.07, 0.05, 24), M.glow, 0.58, 0.86, 0.665).rotation.x = Math.PI / 2;
  const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new T.Vector2(0.68 + u * 1.15, 0.66 * Math.pow(1 - u, 2.1) + 0.02)); }
  const sg = new T.PlaneGeometry(1.05, 1, 1, 24), pa = sg.attributes.position; for (let i = 0; i < pa.count; i++) { const row = Math.floor(i / 2); pa.setZ(i, pts[row].x); pa.setY(i, pts[row].y); } sg.computeVertexNormals();
  add(pr, sg, m(0xffffff, 0.85, 0, { side: T.DoubleSide, map: tex(520, 680, (g, w, h) => { g.fillStyle = '#eaf0ff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { const y = 14 + i * 222; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(24, y, w - 48, 204, 18); g.fill(); g.fillStyle = '#243E8F'; g.fillRect(24, y + 14, w - 48, 40); g.fillStyle = '#101828'; g.font = '700 46px Poppins,sans-serif'; g.fillText('Arnica 30', 52, y + 112); g.fillStyle = '#475467'; g.font = '500 30px Poppins,sans-serif'; g.fillText('4 pills, 3 times a day', 52, y + 164); } }) }));

  // robot guide
  const bot = group(0.15, 0, -1.45, 0.05);
  add(bot, new T.CapsuleGeometry(0.42, 0.28, 12, 36), M.white, 0, 0.56, 0); add(bot, box(0.34, 0.2, 0.06, 0.03), M.red, 0, 0.62, 0.41);
  const arms = [-1, 1].map((k) => { const a = new T.Group(); a.position.set(k * 0.46, 0.8, 0); bot.add(a); add(a, new T.CapsuleGeometry(0.09, 0.36, 8, 20), M.blue, k * 0.05, -0.24, 0); return a; });
  const hd = new T.Group(); hd.position.set(0, 1.56, 0); bot.add(hd);
  add(hd, box(1.3, 0.98, 0.92, 0.24), M.white); add(hd, box(1.04, 0.68, 0.1, 0.05), M.navy, 0, 0, 0.44);
  const eyes = [-0.24, 0.24].map((x) => { const e = add(hd, new T.CapsuleGeometry(0.075, 0.07, 8, 20), M.glow, x, 0.05, 0.5); e.castShadow = false; return e; });
  const sm = add(hd, new T.TorusGeometry(0.11, 0.02, 8, 24, Math.PI), M.glow, 0, -0.12, 0.5); sm.rotation.z = Math.PI; sm.castShadow = false;
  for (const x of [-0.69, 0.69]) add(hd, cyl(0.13, 0.13, 0.12, 28), M.blue, x, 0, 0).rotation.z = Math.PI / 2;
  add(hd, cyl(0.025, 0.025, 0.3, 12), M.steel, 0, 0.62, 0); add(hd, new T.SphereGeometry(0.09, 24, 24), M.red, 0, 0.8, 0);

  // small clinic things
  const mug = group(2.55, 0, 1.75, 0.5); add(mug, cyl(0.27, 0.24, 0.5, 40), M.red, 0, 0.25, 0); add(mug, cyl(0.23, 0.23, 0.02, 40), m(0x3a2418, 0.4), 0, 0.495, 0); add(mug, new T.TorusGeometry(0.15, 0.04, 12, 30), M.red, 0.3, 0.26, 0);
  const pot = group(-4.85, 0, 1.05); add(pot, cyl(0.34, 0.26, 0.52, 40), M.white, 0, 0.26, 0);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, lf = add(pot, new T.SphereGeometry(0.2, 18, 14), M.leaf, Math.cos(a) * 0.2, 0.78 + (i % 3) * 0.16, Math.sin(a) * 0.2); lf.scale.set(0.5, 1.5, 0.28); lf.rotation.set(Math.sin(a) * 0.6, -a, -Math.cos(a) * 0.6); }
  const st = group(-3.35, 0.05, 1.35); const V = (x, z, y = 0) => new T.Vector3(x, y, z);
  const tube = (p) => add(st, new T.TubeGeometry(new T.CatmullRomCurve3(p), 80, 0.045, 12), M.red);
  tube([V(0.95, 0.75), V(0.5, 1.0), V(-0.25, 0.8), V(-0.45, 0.25), V(0, 0)]); tube([V(0, 0), V(0.1, -0.35), V(-0.25, -0.75), V(-0.55, -0.7)]); tube([V(0, 0), V(0.3, -0.3), V(0.35, -0.75), V(0.05, -0.95)]);
  add(st, cyl(0.2, 0.22, 0.1, 40), M.steel, 1.0, 0.0, 0.72); for (const [x, z] of [[-0.6, -0.7], [0, -0.96]]) add(st, new T.SphereGeometry(0.07, 18, 18), M.steel, x, 0, z);

  // view
  const lift = hot.map(() => 0), hop = { t: still ? 9 : 0 }; let over = 0; let W = 1, H = 1, portrait = false, p = 0, goal = 0, mx = 0, my = 0, smx = 0, smy = 0;
  const A = new T.Vector3(), B = new T.Vector3(), L = new T.Vector3(), L2 = new T.Vector3(), base = new T.Vector3();
  const ease = (x) => x * x * (3 - 2 * x);
  function size(w, h, dpr) { W = w; H = h; portrait = w / h < 0.95; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = portrait ? 46 : 34; cam.updateProjectionMatrix(); }
  function frame(t, dt) {
    p = goal; hop.t += dt; hot.forEach((g, j) => { const u = hop.t - 0.25 - j * 0.13, h = u > 0 && u < 0.55 ? Math.sin((u / 0.55) * Math.PI) * 0.42 : 0; lift[j] += ((over === j + 1 ? 0.2 : 0) - lift[j]) * (1 - Math.exp(-dt * 12)); g.position.y = (g === book ? 0.03 : 0) + h + lift[j]; }); smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
    const i = Math.min(4, Math.floor(p)), f = ease(Math.min(1, Math.max(0, p - i)));
    A.fromArray(WIDE[i][0]).lerp(B.fromArray(WIDE[i + 1][0]), f); L.fromArray(WIDE[i][1]).lerp(L2.fromArray(WIDE[i + 1][1]), f);
    const zoomOut = portrait ? (1.12 + 0.5 * (1 - Math.min(1, p))) : 1 + Math.max(0, 1.72 / cam.aspect - 1) * (1 - Math.min(1, p)); A.sub(L).multiplyScalar(zoomOut).add(L); A.y += Math.sin(f * Math.PI) * 0.7;
    cam.position.copy(A).add(base.set(smx * 0.9, -smy * 0.5, 0)); cam.lookAt(L);
    if (portrait) cam.setViewOffset(W, H, 0, H * (0.21 + 0.1 * (1 - Math.min(1, p))), W, H); else { const o = 0.185; cam.setViewOffset(W, H, -W * o, p < 0.5 ? -H * 0.02 : 0, W, H); }
    scan.scale.setScalar(1 + Math.sin(t * 2.2) * 0.025); beam.position.y = Math.sin(t * 1.7) * 0.36;
    bars.forEach((b, j) => { b.scale.y = 0.35 + 1.15 * Math.abs(Math.sin(t * 3.1 + j * 0.8)) * (1 - Math.abs(j - 4) / 6.5); });
    hd.position.y = 1.56 + Math.sin(t * 1.6) * 0.025; const n = Math.round(p), lookX = [0.25, -0.75, 0.6, -0.35, 0.75, 0.85][n];
    hd.rotation.y += (lookX + smx * 0.5 - hd.rotation.y) * (still ? 1 : 0.06); hd.rotation.x += ((n === 3 || n === 4 ? 0.3 : 0.05) - hd.rotation.x) * (still ? 1 : 0.06);
    const bl = t % 4.2 < 0.12 ? 0.12 : 1; eyes.forEach((e) => { e.scale.y = bl; }); eyes[0].position.x = -0.24 + smx * 0.16; eyes[1].position.x = 0.24 + smx * 0.16; eyes.forEach((e) => { e.position.y = 0.05 - smy * 0.12; }); arms[1].rotation.z = n === 0 ? 2.5 + Math.sin(t * 4) * 0.22 * (t % 7 < 2.4 || still ? 1 : 0) : 0.25; arms[0].rotation.z = -0.25;
    r.render(s, cam);
  }
  const ray = new T.Raycaster(), v2 = new T.Vector2();
  return { r, s, cam, hot, size, frame, go: (x) => { goal = x; }, hover: (n) => { over = n; }, spot(n) { const g = hot[n - 1]; A.set(0, [0, 3.5, 2.05, 0.5, 2.1, 1.35][n], 0).add(g.position).project(cam); return [(A.x + 1) / 2 * W, (1 - A.y) / 2 * H]; }, pointer: (x, y) => { mx = x; my = y; },
    pick(x, y) { v2.set((x / W) * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(hot, true)[0]; let o = h && h.object; while (o && !o.userData.stop) o = o.parent; return o ? o.userData.stop : 0; } };
}
