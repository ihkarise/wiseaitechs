# 14 — Lighthouse Checklist

> **Target scores** (per project requirements)

| Category | Mobile | Desktop |
|----------|--------|---------|
| Performance | 95–100 | 98–100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

| Core Web Vital | Target |
|----------------|--------|
| LCP | < 1.8s |
| CLS | < 0.02 |
| INP | < 100ms |

---

## How to Run Lighthouse

### Option 1 — Chrome DevTools (Recommended for manual testing)

1. Open site in Chrome
2. Press `F12` → **Lighthouse** tab
3. Select categories: Performance, Accessibility, Best Practices, SEO
4. Device: Mobile or Desktop
5. Click **Analyze page load**

### Option 2 — CLI (For CI / reproducible scores)

```bash
# Start production preview
npm run build && npm run preview

# In another terminal:
npx lighthouse http://localhost:4321 --preset=desktop --output=html --output-path=./lighthouse-desktop.html
npx lighthouse http://localhost:4321 --preset=mobile --output=html --output-path=./lighthouse-mobile.html
```

### Option 3 — PageSpeed Insights (Production URL)

After deploy: [pagespeed.web.dev](https://pagespeed.web.dev) → enter `https://wiseaitechs.online`

---

## Pages to Audit

Run Lighthouse on **every** page:

| Page | URL | Priority |
|------|-----|----------|
| Homepage | `/` | 🔴 Critical (heaviest page) |
| Wise Pharmacy | `/projects/wise-pharmacy` | 🟠 High |
| WHIMS | `/projects/whims` | 🟠 High |
| Work with us | `/work-with-us` | 🟠 High |
| 404 | `/404` | 🟡 Medium |
| Events listing | `/events` | 🟡 After Phase 4 |
| Contact | `/contact` | 🟡 After Phase 5 |

---

## Performance Checklist

### Images
- [ ] LCP image is WebP/AVIF with PNG fallback
- [ ] LCP image has `fetchpriority="high"`
- [ ] All images have explicit `width` and `height`
- [ ] Below-fold images use `loading="lazy"`
- [ ] No image > 100KB without justification
- [ ] Responsive `srcset` on hero logo

### JavaScript
- [ ] Three.js lazy-loaded (not in initial bundle)
- [ ] No unused JavaScript > 50KB
- [ ] No console errors
- [ ] Main thread work < 3s on mobile
- [ ] TBT < 200ms

### CSS
- [ ] No render-blocking CSS > 50KB
- [ ] Critical above-fold CSS inlined or minimal
- [ ] No unused CSS > 20KB (per page)

### Fonts
- [ ] Self-hosted woff2 with preload
- [ ] `font-display: swap`
- [ ] ≤ 4 font weights loaded
- [ ] No Google Fonts CDN dependency

### Network
- [ ] Total page weight < 1MB (homepage)
- [ ] ≤ 50 requests on initial load
- [ ] Brotli/gzip compression enabled
- [ ] HTTP/2 or HTTP/3 active

### Core Web Vitals
- [ ] LCP < 1.8s (mobile)
- [ ] CLS < 0.02
- [ ] INP < 100ms

---

## Accessibility Checklist

- [ ] Lighthouse Accessibility: 100
- [ ] Skip link present and functional
- [ ] `<main>` landmark exists
- [ ] Single H1 per page
- [ ] Heading hierarchy logical (no skipped levels)
- [ ] All images have appropriate alt text
- [ ] Decorative images have `alt=""` or `aria-hidden`
- [ ] Color contrast ≥ 4.5:1 (text), ≥ 3:1 (large text)
- [ ] All interactive elements keyboard accessible
- [ ] Focus visible on all interactive elements
- [ ] Mobile nav accessible (button + drawer)
- [ ] Form labels associated with inputs
- [ ] Error messages use `role="alert"`
- [ ] Lightbox: dialog semantics + focus trap
- [ ] `prefers-reduced-motion` respected
- [ ] No autoplaying audio/video

---

## SEO Checklist

- [ ] Lighthouse SEO: 100
- [ ] Unique `<title>` per page (50–60 chars)
- [ ] Unique `<meta name="description">` per page (120–160 chars)
- [ ] Canonical URL on every page
- [ ] Open Graph tags (og:title, og:description, og:image, og:url)
- [ ] Twitter Card tags
- [ ] `robots.txt` accessible at `/robots.txt`
- [ ] `sitemap.xml` accessible and complete
- [ ] `href` values are absolute for OG images
- [ ] No broken internal links
- [ ] No `noindex` on production pages
- [ ] Structured data validates ([validator.schema.org](https://validator.schema.org))
- [ ] `lang="en"` on `<html>`
- [ ] Mobile-friendly (viewport meta tag)

---

## Best Practices Checklist

- [ ] Lighthouse Best Practices: 100
- [ ] HTTPS enabled (no mixed content)
- [ ] No browser console errors
- [ ] No deprecated APIs
- [ ] Images have correct aspect ratios
- [ ] `rel="noopener"` on `target="_blank"` links
- [ ] No document.write()
- [ ] CSP header configured
- [ ] No vulnerable JavaScript libraries (check npm audit)
- [ ] Valid `manifest.webmanifest`
- [ ] Properly sized tap targets (≥ 48×48px)

---

## Score Tracking Template

Record scores after each implementation phase:

### Baseline (Phase 0 — before changes)

| Page | Device | Perf | A11y | BP | SEO | LCP | CLS | INP |
|------|--------|------|------|----|-----|-----|-----|-----|
| `/` | Mobile | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/` | Desktop | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |

### After Phase 1 (Foundation)

| Page | Device | Perf | A11y | BP | SEO | LCP | CLS | INP |
|------|--------|------|------|----|-----|-----|-----|-----|
| `/` | Mobile | | | | | | | |

### After Phase 2 (Performance)

| Page | Device | Perf | A11y | BP | SEO | LCP | CLS | INP |
|------|--------|------|------|----|-----|-----|-----|-----|
| `/` | Mobile | | | | | | | |

### Final (Production)

| Page | Device | Perf | A11y | BP | SEO | LCP | CLS | INP |
|------|--------|------|------|----|-----|-----|-----|-----|
| `/` | Mobile | ≥95 | 100 | 100 | 100 | <1.8s | <0.02 | <100ms |
| `/` | Desktop | ≥98 | 100 | 100 | 100 | | | |

---

## Common Lighthouse Failures & Fixes

| Audit | Fix |
|-------|-----|
| Eliminate render-blocking resources | Self-host fonts, inline critical CSS |
| Properly size images | Use WebP/AVIF, srcset, Astro Image |
| Reduce unused JavaScript | Lazy load Three.js |
| Image elements do not have explicit width/height | Add width/height attributes |
| Does not use HTTPS | Configure SSL on host |
| Document doesn't have a meta description | SeoHead component |
| Links are not crawlable | Fix `href="#"` placeholders |
| Background and foreground colors insufficient contrast | Adjust pill/badge colors |
| Heading elements are not in sequentially-descending order | Fix heading levels |
| `[aria-hidden="true"]` contains focusable elements | Audit decorative wrappers |

---

## CI Integration (Future)

Add to `.gitlab-ci.yml`:

```yaml
lighthouse:
  stage: test
  script:
    - npm run build && npm run preview &
    - sleep 5
    - npx lighthouse http://localhost:4321 --preset=mobile --output=json --output-path=./lighthouse.json
    - node scripts/check-lighthouse-scores.js
  artifacts:
    paths:
      - lighthouse.json
```

Gate merges on minimum scores once baseline is established.
