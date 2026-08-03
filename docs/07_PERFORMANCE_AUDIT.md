# 07 — Performance Audit

> **Status:** Phase 0 audit — documentation only.
> **Build analyzed:** `npm run build` on 2026-08-03

---

## Target Metrics

| Metric | Target |
|--------|--------|
| Lighthouse Mobile Performance | 95–100 |
| Lighthouse Desktop Performance | 98–100 |
| LCP | < 1.8s |
| CLS | < 0.02 |
| INP | < 100ms |

**Estimated current state:** Mobile Performance likely **60–80** due to Three.js bundle, unoptimized images, and render-blocking fonts. Formal Lighthouse run required in implementation phase.

---

## Bundle Analysis

### JavaScript

| File | Raw | Gzip | Loaded on |
|------|-----|------|-----------|
| `index.astro_*.js` (Three.js) | **503 KB** | **127 KB** | Homepage only |
| Header script | ~0.2 KB | — | All pages |
| Reveal script | ~0.5 KB | — | All pages |
| Lightbox script | ~0.4 KB | — | Project pages |
| Form script (inline) | ~2 KB | — | Work with us |
| Hand animation (inline) | ~1.5 KB | — | Homepage |

**Critical issue:** Three.js is the entire 503 KB chunk — imported statically in homepage `<script>` without dynamic `import()`.

**Vite warning during build:**
```
Some chunks are larger than 500 kB after minification.
```

### CSS

| File | Size |
|------|------|
| `index.*.css` (homepage scoped) | ~12 KB |
| `index.*.css` (global/shared) | ~8 KB |
| `_slug_.*.css` (project pages) | ~8 KB |

CSS is reasonably sized. Scoped styles per page prevent one giant stylesheet.

### HTML

| Page | Approx size |
|------|-------------|
| `index.html` | 22 KB |
| Project pages | 12–15 KB |
| `work-with-us` | 10 KB |

Announcement bar duplicates items in HTML for marquee — increases DOM size on homepage.

---

## Image Audit

| Asset | Size | Format | Dimensions set? | Lazy? | Preload? |
|-------|------|--------|-----------------|-------|----------|
| `logo-full.png` | 228 KB | PNG | height only (CSS) | No (hero) | No |
| `logo-mono.png` | 600 KB | PNG | height only | No | No |
| `logo-icon.png` | 116 KB | PNG | height only | No | No |
| Project covers | — | Gradient CSS | N/A | N/A | N/A |
| Gallery shots | — | Gradient CSS | N/A | N/A | N/A |

**Total logo payload:** ~944 KB PNG (uncompressed on wire)

**Missing:**
- AVIF / WebP variants
- `srcset` / `sizes` for responsive images
- Explicit `width` and `height` attributes (CLS risk on hero logo)
- `fetchpriority="high"` on LCP candidate
- Astro `<Image>` component with Sharp optimization

**LCP candidate:** Hero `logo-full.png` — large PNG without preload or modern format.

---

## Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```

| Issue | Impact |
|-------|--------|
| Render-blocking stylesheet | Delays FCP |
| 5 font weights loaded | Large download (~150–250 KB) |
| External CDN dependency | Extra DNS + TLS + privacy |
| No subset (Latin only) | Loads unused glyphs |
| No self-hosting | Cannot fully control cache |

**Recommendation:** Self-host Poppins subset (Latin, weights 400/600/700/800), preload `woff2`, `font-display: swap`.

---

## Third-Party Requests

| Origin | Resource | Blocking? |
|--------|----------|-----------|
| fonts.googleapis.com | CSS | Yes |
| fonts.gstatic.com | Font files | After CSS |
| script.google.com | Form POST only | On submit |
| chat.whatsapp.com | Navigation only | On click |

---

## Runtime Performance

### Three.js Robot (Homepage)

- WebGL renderer with `antialias: true`, `pixelRatio` capped at 2
- Continuous `requestAnimationFrame` loop — **runs even when tab visible but user not interacting**
- Scroll + mousemove listeners (passive scroll ✓)
- Hidden on ≤1024px and `prefers-reduced-motion` ✓

**Recommendations:**
- Dynamic `import('three')` only when robot visible
- Pause rAF when `document.hidden` or robot off-screen
- Consider CSS-only fallback for mid-tier devices

### IntersectionObserver (Reveals)

- Efficient — unobserves after trigger ✓
- Stagger delay calculated per sibling index ✓

### Marquee Animation

- CSS `transform` only ✓ (GPU-friendly)
- `will-change: transform` on track — use sparingly

---

## Core Web Vitals Risk Assessment

| Metric | Risk | Cause | Fix |
|--------|------|-------|-----|
| **LCP** | 🔴 High | Large hero PNG + blocking fonts + no preload | Optimize image, preload LCP, self-host fonts |
| **CLS** | 🟡 Medium | Images without width/height; web font swap | Add dimensions, reserve font space |
| **INP** | 🟡 Medium | Three.js main thread work; hand click delay (600ms) | Code-split Three.js; reduce click delay on slow devices |
| **TBT** | 🔴 High | Three.js parse + init on homepage | Lazy load Three.js |
| **FCP** | 🟡 Medium | Blocking font CSS | Inline critical CSS, defer fonts |

---

## Caching & Delivery

| Item | Current | Recommended |
|------|---------|-------------|
| Asset hashing | ✓ `_astro/*.js` hashed | Keep |
| Static assets in `/assets/` | Not hashed | Add cache-busting or move to processed pipeline |
| Compression | Depends on host | Enable Brotli/gzip on CDN |
| CDN | GitLab Pages (basic) | Cloudflare or similar for `wiseaitechs.online` |
| HTTP/2 | Host-dependent | Verify on production |

---

## Critical CSS

**Not implemented.** All CSS loaded via `<link rel="stylesheet">` in `<head>`.

**Recommendation:** Inline above-the-fold styles (header, hero, announcement) for first paint; defer rest.

---

## Code Splitting Opportunities

| Current | Proposed |
|---------|----------|
| Three.js in homepage bundle | `const THREE = await import('three')` on `requestIdleCallback` |
| Inline hand script | Move to small external module |
| Form handler inline | Shared `lib/forms.ts` module |
| Per-page CSS | Already split by Astro ✓ |

---

## Performance Implementation Priority

### P0 (Must fix for target scores)

1. Lazy-load Three.js with dynamic import
2. Convert logos to WebP/AVIF with `<picture>` + dimensions
3. Preload LCP image (`logo-full.webp`)
4. Self-host subset Poppins fonts
5. Add `width`/`height` to all `<img>` tags

### P1 (High impact)

6. Pause Three.js when tab hidden / off-screen
7. Reduce font weights loaded (drop 500 if unused)
8. Add Astro sitemap integration (negligible perf, helps SEO)
9. Compress `logo-mono.png` (600KB → <30KB target)

### P2 (Polish)

10. Inline critical CSS for hero
11. `fetchpriority="high"` on hero image, `loading="lazy"` below fold
12. Service worker for font/asset caching (optional)

---

## Measurement Plan

Run before/after each implementation phase:

```bash
npx lighthouse http://localhost:4321 --preset=desktop --output=json
npx lighthouse http://localhost:4321 --preset=mobile --output=json
```

Track in `docs/14_LIGHTHOUSE_CHECKLIST.md`.
