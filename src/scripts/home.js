// Homepage movement: the desk tour, section reveals, the label maker and the questions.
// Every section works without this file. The 3D desk loads later, and only where it runs smoothly.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = (id) => document.getElementById(id), all = (q) => [...document.querySelectorAll(q)];
const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HEAD = 72;
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.7 });

// ---- label maker: the sheet answers every change with a small ripple
const COLS = { 12: 2, 24: 3, 40: 4 }, form = $('lf'), sheet = $('a4');
const draw = (pop) => {
  const many = +form.elements.n.value, cols = COLS[many];
  $('thumb').style.transform = `translateX(${Object.keys(COLS).indexOf(String(many)) * 100}%)`;
  sheet.style.gridTemplate = `repeat(${many / cols},minmax(0,1fr))/repeat(${cols},minmax(0,1fr))`;
  const text = (id) => esc($(id).value.trim());
  sheet.innerHTML = `<div class="lb"><i>${text('clinic') || '&nbsp;'}</i><b>${text('med') || '&nbsp;'}</b><span>${text('dose')}</span></div>`.repeat(many);
  if (pop && !calm) gsap.from('.lb', { scale: 0.94, duration: 0.24, ease: 'power2.out', stagger: { amount: 0.12, grid: [many / cols, cols], from: 'start' } });
};
form.addEventListener('input', () => draw(true));
form.addEventListener('submit', (e) => { e.preventDefault(); document.documentElement.classList.add('labels-only'); print(); });
addEventListener('afterprint', () => document.documentElement.classList.remove('labels-only'));
draw();

// ---- questions open and close smoothly
all('.qa').forEach((d) => {
  const answer = d.querySelector('.ans');
  d.classList.toggle('open', d.open);
  d.firstElementChild.addEventListener('click', (e) => {
    if (calm) { setTimeout(() => d.classList.toggle('open', d.open)); return; }
    e.preventDefault();
    const open = d.classList.toggle('open');
    if (open) {
      const from = d.open ? answer.offsetHeight : 0; d.open = true;
      gsap.fromTo(answer, { height: from }, { height: 'auto', duration: 0.3, overwrite: true, onComplete: () => ScrollTrigger.refresh() });
    } else gsap.to(answer, { height: 0, duration: 0.2, overwrite: true, onComplete: () => { d.open = false; answer.style.height = ''; ScrollTrigger.refresh(); } });
  });
});

// ---- desk tour. S.i = which stop, S.p = which place on the desk the camera looks at
const tour = $('tour'), stage = $('stage'), dock = $('dock'), tabs = $('tabs'), stops = all('.stop');
const places = stops.map((s) => +s.dataset.place), S = { i: 0, p: 0 };
const pill = tabs.querySelector('i'), buttons = [...tabs.querySelectorAll('button')];
let set = '', desk = null, now = -1;

// still pictures: the first one is in the page, the others load once the page is ready
const loadPics = () => {
  const ratio = stage.clientWidth / stage.clientHeight, next = ratio < 0.7 ? 'phone' : ratio < 0.95 ? 'tablet' : 'wide';
  if (next === set) return;
  set = next;
  $('pics').querySelectorAll(':scope>img').forEach((img) => img.remove());
  for (const p of places.slice(1)) $('pics').insertAdjacentHTML('beforeend', `<img alt="" data-place="${p}" src="/assets/desk/${set}-${p}.webp"${p === places[Math.max(now, 0)] ? ' class="on"' : ''}>`);
};
const goTo = (i) => (i === 'skip' ? $('label-maker').scrollIntoView() : scrollTo({ top: tour.offsetTop - HEAD + stops[0].offsetHeight * i }));
tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) goTo(b.dataset.i === 'skip' ? 'skip' : +b.dataset.i); });
const show = () => {
  const i = Math.min(stops.length - 2, Math.floor(S.i)), f = S.i - i, a = buttons[Math.max(0, i)], b = buttons[i + 1];
  const x = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * f;
  pill.style.transform = `translateX(${x}px)`; pill.style.width = `${a.offsetWidth + (b.offsetWidth - a.offsetWidth) * f}px`;
  if (dock.scrollWidth > dock.clientWidth) dock.scrollLeft = x - 16;
  if (desk) desk.go(S.p);
  const n = Math.round(S.i);
  if (n === now) return;
  now = n;
  $('pics').querySelectorAll('img').forEach((img) => img.classList.toggle('on', +img.dataset.place === places[n]));
  buttons.forEach((b, k) => b.setAttribute('aria-current', String(k === n)));
};
if (stops.length > 1) {
  const path = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.6 }, onUpdate: show, scrollTrigger: { trigger: tour, start: `top ${HEAD}px`, end: 'bottom bottom', scrub: calm ? true : 0.6, invalidateOnRefresh: true } });
  for (let i = 1; i < stops.length; i++) path.to(S, { i, p: places[i], ...(calm ? { duration: 0.01, ease: 'none' } : {}) }, i - 1 + (calm ? 0.5 : 0.2));
  path.to({}, { duration: 0.2 }, stops.length - 1);
  show();
} else dock.hidden = true;

if (!calm) {
  const words = (h) => { h.innerHTML = h.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' '); h.querySelectorAll('.w').forEach((w) => { w.style.display = 'inline-block'; }); return h.children; };
  const hero = document.querySelector('.hero');
  gsap.to(hero, { opacity: 0, y: -48, ease: 'none', scrollTrigger: { trigger: stops[0], start: `top ${HEAD}px`, end: '+=40%', scrub: true, onLeave: () => { hero.inert = true; }, onEnterBack: () => { hero.inert = false; } } });
  const cards = all('.card');
  cards.forEach((c, i) => {
    const t = gsap.timeline({ scrollTrigger: { trigger: stops[i + 1], start: 'top 60%', end: 'bottom 60%', scrub: 0.3 } });
    t.from(c, { opacity: 0, y: 64, scale: 0.96, duration: 0.3 }).from(c.children, { y: 24, opacity: 0, stagger: 0.04, duration: 0.2 }, 0.1).to({}, { duration: 0.35 });
    if (i < cards.length - 1) t.to(c, { opacity: 0, y: -48, duration: 0.2, ease: 'power1.in' });
  });
  all('.band h2').forEach((h) => gsap.from(words(h), { y: 32, opacity: 0, stagger: 0.04, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }));
  for (const q of ['.grid', '.cards', '.who', '.facts', '#lf']) all(q).forEach((g) => gsap.from(g.children, { y: 48, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity', scrollTrigger: { trigger: g, start: 'top 84%', once: true } }));
  // the sheet straightens and its labels print as it arrives
  gsap.fromTo(sheet, { rotation: 8, y: 96 }, { rotation: -2, y: 0, ease: 'none', scrollTrigger: { trigger: '.deskbox', start: 'top bottom', end: 'top 20%', scrub: 0.6 } });
  gsap.from('.lb', { opacity: 0, y: -16, duration: 0.3, stagger: { amount: 0.7 }, scrollTrigger: { trigger: '.deskbox', start: 'top 64%', once: true } });
  if (document.querySelector('.about .ph img')) gsap.fromTo('.about .ph img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
}

// ---- live 3D: starts on the first mouse move, scroll or key, so the page stays light until then
const hasGraphics = () => {
  const gl = document.createElement('canvas').getContext('webgl2');
  const info = gl?.getExtension('WEBGL_debug_renderer_info'), name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl) && (window.KEEP3D || !/swiftshader|llvmpipe|software|basic render/i.test(name));
};
const small = () => innerWidth < 560 || (Math.min(innerWidth, innerHeight) < 600 && matchMedia('(pointer:coarse)').matches);
async function start3D() {
  if (calm || small() || navigator.connection?.saveData || !hasGraphics()) return;
  let d;
  try { d = (await import('../desk/scene.js')).createDesk($('c')); } catch { return; }
  const canvas = $('c'), tip = $('tip'), named = new Map(stops.slice(1).map((s, i) => [+s.dataset.place, { name: s.dataset.name, i: i + 1 }]));
  const fit = () => d.size(stage.clientWidth, stage.clientHeight, Math.min(devicePixelRatio, 2));
  let seen = true, last = 0, slow = 0, count = 0, t = 0, off = false, over = 0;
  fit(); new ResizeObserver(fit).observe(stage);
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(tour);
  desk = d; d.go(S.p);
  const point = (n) => {
    if (!named.has(n)) n = 0;
    if (n === over) return;
    over = n; d.hover(n); tip.classList.toggle('on', n > 0); canvas.style.cursor = n ? 'pointer' : '';
    if (n) tip.firstElementChild.textContent = named.get(n).name;
  };
  const loop = (ms) => {
    if (off) return;
    requestAnimationFrame(loop);
    const raw = ms - last, dt = Math.min(0.1, raw / 1000); last = ms;
    if (!seen || document.hidden) return;
    t += dt; d.frame(t, dt);
    if (over) { const [x, y] = d.spot(over); tip.style.transform = `translate(${x}px,${Math.max(48, y - 16)}px)`; }
    if (++count === 3) tour.classList.add('live');
    // a slow computer goes back to the pictures
    if (count > 10 && count < 70) { slow += raw > 70; if (slow > 30 && !window.KEEP3D) { off = true; desk = null; point(0); tour.classList.remove('live'); } }
  };
  requestAnimationFrame(loop);
  const at = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r]; };
  stage.addEventListener('pointermove', (e) => { const [x, y, r] = at(e); d.pointer(x / r.width - 0.5, y / r.height - 0.5); point(!off && e.target === canvas && S.p < 0.5 ? d.pick(x, y) : 0); });
  stage.addEventListener('pointerleave', () => point(0));
  canvas.addEventListener('click', (e) => { const [x, y] = at(e), hit = !off && named.get(d.pick(x, y)); if (hit) goTo(hit.i); });
}

const onFirstAction = (run) => {
  const kinds = ['pointermove', 'pointerdown', 'scroll', 'keydown'];
  const go = () => { kinds.forEach((k) => removeEventListener(k, go)); run(); };
  if (scrollY > 0) run(); else kinds.forEach((k) => addEventListener(k, go, { passive: true }));
};
const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 800));
const ready = () => idle(() => { loadPics(); addEventListener('resize', () => { loadPics(); show(); }); onFirstAction(() => idle(start3D)); });
document.fonts.ready.then(() => { ScrollTrigger.refresh(); show(); });
if (document.readyState === 'complete') ready(); else addEventListener('load', ready, { once: true });
