# 11 — Implementation Plan

> **Status:** Phase 0 complete. This roadmap governs all production code changes.
> **Principle:** Incremental improvements. Preserve identity. Never rewrite from scratch.

---

## Phase Overview

| Phase | Name | Deliverable | Code changes? |
|-------|------|-------------|---------------|
| 0 | Understand | 15 docs in `/docs` | ✗ Docs only |
| 1 | Foundation | Config, SEO infra, security headers | ✓ |
| 2 | Performance | Images, fonts, JS splitting | ✓ |
| 3 | Accessibility | Nav, landmarks, focus, a11y fixes | ✓ |
| 4 | Features | Events system, contact system | ✓ |
| 5 | Content | About section, real URLs, screenshots | ✓ |
| 6 | Deploy | wiseaitechs.online go-live | ✓ |
| 7 | QA | Lighthouse 95+, full checklist | ✓ |

**Current status:** Phase 3 complete (2026-08-03) → await manual QA before Phase 4.

---

## Phase 1 — Foundation (Config & SEO Infrastructure)

**Goal:** Establish production config without changing visual design.

### 1.1 Site URL Configuration

- [x] Add `SITE_URL` env var support in `astro.config.mjs` (default: `https://wiseaitechs.online`)
- [x] Create `.env.example` documenting variables
- [x] `site.json` already uses relative paths only (no localhost)

### 1.2 SEO Head Component

- [x] Create `src/components/seo/SeoHead.astro` (canonical, OG, Twitter, optional `noindex`)
- [x] Integrate into `BaseLayout.astro`
- [ ] Create `public/og-default.jpg` (1200×630) — **deferred to Phase 2**; interim OG image: `logo-full.png`

### 1.3 Sitemap & Robots

- [x] Install `@astrojs/sitemap` integration (single new dependency)
- [x] Add `public/robots.txt` with sitemap reference
- [x] Verify public routes in sitemap (6 indexable pages; 404 excluded by design)

### 1.4 Structured Data

- [x] Organization JSON-LD in `BaseLayout`
- [x] SoftwareApplication schema on project pages
- [x] BreadcrumbList on project pages
- [x] WebSite schema on homepage

### 1.5 Web Manifest

- [x] Create `public/manifest.webmanifest`
- [x] Link from `BaseLayout`
- [x] Icons reference `logo-icon.png` (dedicated 192/512 exports deferred to Phase 2)

### 1.6 Security Headers

- [x] Add `public/_headers` (Cloudflare Pages / compatible hosts)
- [x] CSP policy (allows inline scripts, Google Fonts, Apps Script)
- [x] X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- [ ] GitLab Pages header config — **documented in deployment guide** (GitLab does not read `_headers`)

**Exit criteria:** Lighthouse SEO ≥ 95, Best Practices ≥ 90 — **verify in Phase 7 / after deploy**

---

## Phase 2 — Performance Optimization

**Goal:** Hit LCP < 1.8s, reduce JS payload, optimize images.

### 2.1 Image Pipeline

- [x] Convert logos to WebP + AVIF with PNG fallback (`BrandPicture` + `<picture>`)
- [x] Add explicit `width` and `height` on all brand images
- [x] `fetchpriority="high"` + AVIF preload on hero LCP image
- [x] `loading="lazy"` on below-fold images (logo-mono, footer icon)
- [x] Compress `logo-mono` via responsive variants (50w avif ~2.3KB)
- [ ] Set up `public/images/projects/` with optimized screenshots — **Phase 5 content**

### 2.2 Font Optimization

- [x] Self-host Poppins Latin subset (weights 400, 500, 600, 700, 800)
- [x] Preload primary 400 weight woff2
- [x] Remove Google Fonts CDN links
- [x] `font-display: swap` in `@font-face`

### 2.3 JavaScript Optimization

- [x] Dynamic `import('three')` for robot on `requestIdleCallback`
- [x] Pause Three.js rAF when `document.hidden`
- [x] Extract robot to `src/scripts/robot.ts`
- [ ] Further tree-shake Three.js — **optional; full module still needed for WebGL**

### 2.4 CSS Optimization

- [ ] Audit scoped CSS for duplication — **deferred; no measured regression**
- [ ] Inline critical CSS — **deferred; measure on production**

**Exit criteria:** Lighthouse Mobile Performance ≥ 90 — **pending manual QA on production/preview**

---

## Phase 3 — Accessibility

**Goal:** WCAG 2.2 AA compliance, Lighthouse Accessibility 100.

### 3.1 Landmarks & Navigation

- [x] Skip link ("Skip to main content")
- [x] Wrap content in `<main id="main-content">`
- [x] `aria-label` on `<nav>`
- [x] Mobile menu: hamburger button + drawer with focus trap
- [x] `:focus-visible` styles on all interactive elements

### 3.2 Component Fixes

- [x] Lightbox: `role="dialog"`, focus trap, `<button>` close
- [x] Gallery: `<button>` elements with `aria-label`
- [x] Form: `role="alert"` on errors, `role="status"` on success
- [x] Announcement: `role="region"` + `aria-label`

### 3.3 Content Fixes

- [x] Add `#about` section to homepage (fixes broken nav)
- [x] Remove or fix dead `href="#"` links (unavailable socials marked "coming soon")
- [ ] Verify color contrast with automated tool

**Exit criteria:** Lighthouse Accessibility 100, manual keyboard test pass — **pending manual QA on production/preview**

---

## Phase 4 — Event System (New Feature)

**Goal:** Reusable event module per requirements.

### 4.1 Content Layer

- [ ] Add `events` collection in `content.config.ts`
- [ ] Schema: title, slug, date, time, location, description, status, registrationUrl
- [ ] Sample event markdown files

### 4.2 Components

- [ ] `EventCard.astro` — card for listing page
- [ ] `EventRegistrationForm.astro` — validated form
- [ ] `src/lib/events.ts` — shared utilities (date formatting, validation)

### 4.3 Pages

- [ ] `/events` — event listing with cards
- [ ] `/events/[slug]` — event detail
- [ ] `/events/register` — registration form (query param or path)
- [ ] `/events/success` — confirmation page
- [ ] Calendar integration placeholder (`.ics` download or "Add to Google Calendar" stub)

### 4.4 Integration

- [ ] Link from homepage modules section or announcement bar
- [ ] Add to sitemap
- [ ] SEO metadata per event page

**Design constraint:** Match existing card/section aesthetic — no new design language.

---

## Phase 5 — Contact System (New Feature)

**Goal:** Unified contact hub alongside existing work-with-us.

### 5.1 Contact Page

- [ ] `/contact` page with:
  - Contact form (reuse form patterns from work-with-us)
  - WhatsApp button
  - Email mailto link (add to site.json)
  - Google Maps embed placeholder (Kottayam clinic location)

### 5.2 Shared Form Module

- [ ] Extract `src/lib/forms.ts` — validation, sanitization, submission
- [ ] Sanitize all user inputs before display/submission
- [ ] Shared success/error UI component

### 5.3 Navigation

- [ ] Add Contact to header/footer (or clarify Work with us vs Contact distinction)

---

## Phase 6 — Content & Polish

### 6.1 Content Updates

- [ ] Replace GitHub `#` placeholders with real URLs (when available)
- [ ] Add project cover images and gallery screenshots
- [ ] Update social links in `site.json`
- [ ] Extract modules to `site.json` or content collection (maintainability)

### 6.2 Code Quality

- [ ] Add `npm run check` (astro check) to CI
- [ ] Extract `SectionHead.astro`, `CtaBand.astro` (DRY)
- [ ] Deduplicate nav links into shared config
- [ ] Fix AnnouncementBar fragment key warning

### 6.3 Developer Experience

- [ ] Update README with production build instructions
- [ ] Extend AGENTS.md with new routes and patterns

---

## Phase 7 — Deployment to wiseaitechs.online

See `12_DEPLOYMENT_GUIDE.md` and `13_DNS_SETUP_GUIDE.md`.

- [ ] Configure DNS
- [ ] Set up hosting (GitLab Pages + custom domain OR Cloudflare Pages)
- [ ] Enable HTTPS
- [ ] Set production env vars
- [ ] Smoke test all routes
- [ ] Submit sitemap to Google Search Console

---

## Phase 8 — Final QA

See `14_LIGHTHOUSE_CHECKLIST.md` and `15_FINAL_QA_CHECKLIST.md`.

---

## Implementation Order (Recommended Sprint Sequence)

```
Sprint 1: Phase 1 (Foundation) + Phase 3.1 (skip link, main, focus)
Sprint 2: Phase 2 (Performance — images, fonts, Three.js lazy load)
Sprint 3: Phase 3 (Remaining a11y) + Phase 5.2 (form module)
Sprint 4: Phase 4 (Events) + Phase 5 (Contact)
Sprint 5: Phase 6 (Content polish) + Phase 7 (Deploy)
Sprint 6: Phase 8 (QA + Lighthouse tuning)
```

---

## Risk Register

| Risk | Mitigation |
|------|------------|
| Three.js lazy load breaks robot timing | Feature-detect WebGL; test on target devices |
| CSP blocks Google Apps Script form | Whitelist `script.google.com` in form-action |
| Domain DNS propagation delay | Deploy to staging subdomain first |
| Image conversion changes visual quality | Side-by-side comparison before replacing |
| Mobile nav changes header layout | Match existing spacing tokens exactly |

---

## Definition of Done (Project)

- [ ] All 15 documentation files accurate and committed
- [ ] Lighthouse targets met (mobile + desktop)
- [ ] WCAG 2.2 AA manual audit pass
- [ ] `https://wiseaitechs.online` live with HTTPS
- [ ] No console errors on any page
- [ ] No broken links
- [ ] Events + Contact systems functional
- [ ] Deployment + DNS guides validated by non-coder walkthrough
