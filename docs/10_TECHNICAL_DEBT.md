# 10 — Technical Debt

> **Status:** Phase 0 audit — documentation only.

---

## Debt Register

Prioritized by impact on production readiness. Severity: 🔴 Critical · 🟠 High · 🟡 Medium · 🟢 Low

---

## Infrastructure & Configuration

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-01 | 🔴 | Domain mismatch | `astro.config.mjs` | `wiseaitechs.com` vs target `wiseaitechs.online` |
| TD-02 | 🔴 | No environment-based config | Project-wide | Site URL, endpoints hardcoded in JSON/mjs |
| TD-03 | 🟡 | GitLab CI dist→public swap | `.gitlab-ci.yml` | Unusual pattern; document for non-coders |
| TD-04 | 🟢 | No `astro check` in CI | `.gitlab-ci.yml` | Type errors not caught in pipeline |
| TD-05 | 🟢 | No lint/format tooling | Project-wide | ESLint, Prettier absent |

---

## Performance Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-10 | 🔴 | Three.js eager load (503KB) | `index.astro` | Blocks main thread on homepage |
| TD-11 | 🔴 | Unoptimized PNG logos (944KB) | `public/assets/` | Especially logo-mono at 600KB |
| TD-12 | 🟠 | Google Fonts render-blocking | `BaseLayout.astro` | 5 weights from CDN |
| TD-13 | 🟠 | No image width/height | All `<img>` tags | CLS risk |
| TD-14 | 🟡 | Three.js rAF always running | `index.astro` | No pause on hidden tab |
| TD-15 | 🟡 | Marquee DOM duplication | `AnnouncementBar.astro` | Inflated HTML for loop |
| TD-16 | 🟢 | No Astro `<Image>` usage | Project-wide | Missing Sharp pipeline |

---

## Accessibility Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-20 | 🔴 | No mobile navigation | `Header.astro`, `global.css` | Nav hidden ≤860px with no replacement |
| TD-21 | 🔴 | Lightbox not accessible | `[slug].astro` | `<span>` close, no dialog semantics |
| TD-22 | 🟠 | No skip link / `<main>` | `BaseLayout.astro` | Landmark structure incomplete |
| TD-23 | 🟠 | No focus-visible styles | `global.css` | Buttons/links lack visible focus |
| TD-24 | 🟡 | Gallery not keyboard accessible | `[slug].astro` | Click-only `<div>` elements |
| TD-25 | 🟡 | Form ARIA live regions | `work-with-us.astro` | Error/success not announced |
| TD-26 | 🟡 | Announcement SR duplication | `AnnouncementBar.astro` | Duplicated items in DOM |

---

## SEO Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-30 | 🔴 | No sitemap | Missing | Need `@astrojs/sitemap` |
| TD-31 | 🔴 | No robots.txt | Missing | Crawl directives absent |
| TD-32 | 🔴 | No Open Graph / Twitter | `BaseLayout.astro` | Social sharing broken |
| TD-33 | 🔴 | No canonical URLs | `BaseLayout.astro` | Duplicate content risk |
| TD-34 | 🟠 | No structured data | All pages | Missing JSON-LD |
| TD-35 | 🟠 | No web manifest | Missing | PWA metadata absent |
| TD-36 | 🟡 | 404 uses default description | `404.astro` | Should have unique meta |

---

## Content & IA Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-40 | 🔴 | `#about` nav target missing | Header, Footer | Broken user expectation |
| TD-41 | 🟠 | Placeholder GitHub URLs (`#`) | All project `.md` | Dead CTAs on every project |
| TD-42 | 🟠 | Placeholder social URLs (`#`) | `site.json` | YouTube, LinkedIn, Google Business |
| TD-43 | 🟠 | No project screenshots | `public/images/projects/` | Gallery shows gradients only |
| TD-44 | 🟡 | Modules hardcoded in page | `index.astro` | Should be in content config |
| TD-45 | 🟡 | `status` field unused | `content.config.ts` | Schema field not rendered |
| TD-46 | 🟢 | No events system | N/A | Requested new feature |
| TD-47 | 🟢 | No dedicated contact page | N/A | Only work-with-us exists |

---

## Security Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-50 | 🟠 | No Content Security Policy | Missing | XSS mitigation absent |
| TD-51 | 🟠 | No security headers | Missing | HSTS, X-Frame-Options, etc. |
| TD-52 | 🟡 | Form uses `no-cors` | `work-with-us.astro` | Cannot verify submission success |
| TD-53 | 🟡 | No client-side input sanitization | Form script | Server-side assumed (Apps Script) |
| TD-54 | 🟢 | Apps Script URL in site.json | `site.json` | Public endpoint (expected for forms) |
| TD-55 | 🟢 | `rel="noopener"` on externals | Various | ✓ Already present |

---

## Code Quality Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-60 | 🟡 | Inline styles on 404 | `404.astro` | Inconsistent with design system |
| TD-61 | 🟡 | Fragment without key in map | `AnnouncementBar.astro` | Astro may warn; use keyed wrapper |
| TD-62 | 🟡 | Duplicated nav link lists | Header + Footer | DRY violation |
| TD-63 | 🟡 | Mixed `<script>` and `<script is:inline>` | Pages | Inconsistent bundling strategy |
| TD-64 | 🟡 | Global `h1`/`h2` styles in slug page | `[slug].astro` | Unscoped element selectors |
| TD-65 | 🟢 | No TypeScript in scripts | Client scripts | All plain JS |
| TD-66 | 🟢 | No tests | Project-wide | Zero test coverage |

---

## DevOps Debt

| ID | Severity | Item | Location | Notes |
|----|----------|------|----------|-------|
| TD-70 | 🟠 | No staging environment | CI | Only production deploy on default branch |
| TD-71 | 🟠 | No Lighthouse CI | CI | Performance regressions undetected |
| TD-72 | 🟡 | `node_modules/.bin` permissions | Environment | May need chmod on some filesystems |
| TD-73 | 🟡 | No deploy preview for MRs | GitLab CI | Only default branch deploys |

---

## Dependency Debt

| ID | Severity | Item | Notes |
|----|----------|------|-------|
| TD-80 | 🟡 | npm audit: 6 vulnerabilities | 1 low, 5 high — review in implementation |
| TD-81 | 🟢 | Three.js full import | Only uses core — tree-shaking limited by `import *` |

---

## Debt Summary by Category

| Category | Critical | High | Medium | Low |
|----------|----------|------|--------|-----|
| Infrastructure | 1 | 0 | 1 | 2 |
| Performance | 2 | 2 | 2 | 1 |
| Accessibility | 2 | 2 | 3 | 0 |
| SEO | 4 | 2 | 1 | 0 |
| Content/IA | 1 | 3 | 2 | 2 |
| Security | 0 | 2 | 2 | 1 |
| Code Quality | 0 | 0 | 5 | 2 |
| DevOps | 0 | 2 | 2 | 0 |
| Dependencies | 0 | 0 | 1 | 1 |

**Total items:** 41

---

## Quick Wins (< 1 hour each)

1. TD-01 — Update site URL in config
2. TD-31 — Add `robots.txt`
3. TD-40 — Add `#about` section to homepage
4. TD-22 — Add skip link + `<main>`
5. TD-42 — Remove or fix `#` social links
6. TD-36 — Custom 404 description

---

## Do Not "Fix" (Intentional Design)

- Three.js robot mascot (optimize, don't remove) — TD-10, TD-14
- Robotic hand card animation — preserve interaction
- Scroll reveal system — preserve choreography
- WhatsApp-centric conversion flow — preserve CTAs
- Red announcement marquee — preserve brand urgency
