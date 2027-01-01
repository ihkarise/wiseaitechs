const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function slidesOf(root) {
  return [...root.querySelectorAll('[data-slide]')];
}

function countUp(slide) {
  const el = slide.querySelector('[data-count]');
  if (!el || reduce()) return;
  const to = Number(el.getAttribute('data-count'));
  if (!Number.isFinite(to)) return;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / 1000);
    el.textContent = String(Math.round(to * t));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
}

function fitName(ctx, text, maxWidth, start) {
  let size = start;
  ctx.font = `800 ${size}px Poppins, sans-serif`;
  while (size > 36 && ctx.measureText(text).width > maxWidth) {
    size -= 4;
    ctx.font = `800 ${size}px Poppins, sans-serif`;
  }
  return size;
}

async function saveCard(button) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#101828';
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = '#FFC107';
  ctx.fillRect(0, 0, 1080, 28);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  const name = button.dataset.name || '';
  const size = fitName(ctx, name, 900, 92);
  ctx.font = `800 ${size}px Poppins, sans-serif`;
  ctx.fillText(name, 540, 620);
  ctx.fillStyle = '#FFC107';
  ctx.font = '800 84px Poppins, sans-serif';
  ctx.fillText(button.dataset.title || '', 540, 760);
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 42px Poppins, sans-serif';
  if (button.dataset.place) ctx.fillText(button.dataset.place, 540, 860);
  ctx.fillText(button.dataset.skill || '', 540, 940);
  ctx.font = '600 36px Poppins, sans-serif';
  ctx.fillText('WiseAitechs Wrapped 2026', 540, 1680);
  const link = document.createElement('a');
  link.download = 'wiseaitechs-wrapped-2026.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function startStory() {
  const root = document.querySelector('[data-story]');
  if (!root || root.dataset.ready === '1') return;
  root.dataset.ready = '1';
  root.classList.add('is-player');

  const slides = slidesOf(root);
  const bars = root.querySelector('[data-bars]');
  const frame = root.querySelector('.story-frame');
  let index = 0;
  let heldAt = 0;

  bars.innerHTML = slides.map(() => '<i><b></b></i>').join('');
  const barItems = [...bars.querySelectorAll('i')];

  function paint() {
    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
    });
    barItems.forEach((bar, i) => {
      bar.className = i < index ? 'done' : i === index ? 'now' : '';
      const fill = bar.querySelector('b');
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    });
    if (frame) frame.dataset.tone = slides[index].dataset.tone || 'navy';
    const slide = slides[index];
    [...slide.children].forEach((child, i) => child.style.setProperty('--n', String(i)));
    [...slide.querySelectorAll('li')].forEach((item, i) => item.style.setProperty('--n', String(i + 2)));
    slide.querySelectorAll('.hit, .later, li, :scope > *').forEach((el) => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    });
    countUp(slide);
  }

  function go(next) {
    index = Math.max(0, Math.min(slides.length - 1, next));
    paint();
  }

  bars.addEventListener('animationend', (event) => {
    if (!event.target.matches('b')) return;
    if (reduce() || index >= slides.length - 1) return;
    go(index + 1);
  });

  root.querySelector('[data-prev]').addEventListener('click', (event) => {
    if (event.detail && Date.now() - heldAt > 350) return;
    go(index - 1);
  });
  root.querySelector('[data-next]').addEventListener('click', (event) => {
    if (event.detail && Date.now() - heldAt > 350) return;
    go(index + 1);
  });

  const pause = () => root.classList.add('is-paused');
  const resume = () => root.classList.remove('is-paused');
  root.addEventListener('pointerdown', (event) => {
    if (event.target.closest('a, input, .story-actions, .story-close')) return;
    heldAt = Date.now();
    pause();
  });
  root.addEventListener('pointerup', resume);
  root.addEventListener('pointercancel', resume);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else resume();
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') go(index + 1);
    if (event.key === 'ArrowLeft') go(index - 1);
    if (event.key === 'Escape') location.href = '/wrapped/';
  });
  root.tabIndex = 0;
  root.focus({ preventScroll: true });

  const share = root.querySelector('[data-share]');
  if (share) {
    if (!navigator.share) share.hidden = true;
    else {
      share.hidden = false;
      share.addEventListener('click', async () => {
        try {
          await navigator.share({ title: document.title, url: location.href });
        } catch {
          /* closed the share sheet */
        }
      });
    }
  }
  const copy = root.querySelector('[data-copy]');
  if (copy) {
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        copy.textContent = 'Link copied';
        setTimeout(() => { copy.textContent = 'Copy link'; }, 2000);
      } catch {
        copy.textContent = 'Copy link';
      }
    });
  }
  const save = root.querySelector('[data-save]');
  if (save) save.addEventListener('click', () => saveCard(save));

  paint();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startStory);
else startStory();
