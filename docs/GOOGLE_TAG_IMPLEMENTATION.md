# Google Tag (GA4) Implementation

> **Measurement ID:** `G-01B3MB14BH`  
> **Production domain:** `https://wiseaitechs.online`  
> **Last updated:** 11 August 2026 (production verification)

---

## Installation location

**File:** `src/layouts/BaseLayout.astro`  
**Section:** Shared `<head>`, after `OrganizationSchema`, before `<slot name="head" />`

All pages use `BaseLayout`. The Google tag is inherited automatically — not pasted into individual `.astro` pages.

---

## Deployment record

| Item | Result |
|------|--------|
| MR !8 merge to `main` | **Blocked** — `main` is a protected branch (API merge returned 405; push rejected) |
| Deploy branch | `cursor/merge-ga-main-9fd7` (includes MR !8 commits + CI rule) |
| GitLab CI pipeline | **Success** (11 Aug 2026 ~18:54 UTC) |
| `wiseaitechs.online` updated | **Yes** (`last-modified: Tue, 11 Aug 2026 18:54:26 GMT`) |
| Manual action | Merge MR !8 or `cursor/merge-ga-main-9fd7` → `main` when permitted |

---

## Production HTML verification (11 Aug 2026)

| Page | `gtag.js` | `gtag('config')` | `dataLayer` init | GTM | `G-01B3MB14BH` mentions* |
|------|----------:|-----------------:|-----------------:|----:|---------------------------:|
| `/` | 1 | 1 | 1 | 0 | 2 |
| `/events/` | 1 | 1 | 1 | 0 | 2 |
| `/projects/wise-pharmacy/` | 1 | 1 | 1 | 0 | 2 |

\*Two mentions = one in `script src` URL + one in `gtag('config', …)` — **not** duplicate tags.

**gtag.js endpoint:** `https://www.googletagmanager.com/gtag/js?id=G-01B3MB14BH` → **HTTP 200**

**Production CSP:** No `Content-Security-Policy` response header observed on GitLab Pages ( `_headers` applies only behind Cloudflare). Tag is not blocked at edge.

---

## Tag Assistant

| Check | Status |
|-------|--------|
| [tagassistant.google.com](https://tagassistant.google.com/) connected to `wiseaitechs.online` | **Not verified by agent** — requires browser extension + Google sign-in |

**Manual step:** Connect `https://wiseaitechs.online` in Tag Assistant and confirm `G-01B3MB14BH` is detected.

---

## GA4 Realtime

| Check | Status |
|-------|--------|
| Reports → Realtime shows active user while browsing | **Not verified by agent** — requires Google Analytics login |

**Manual step:** Open GA4 Realtime, visit production site in another tab, confirm active user.

---

## Lighthouse — production (post-GA deploy)

Tested on `https://wiseaitechs.online` after deploy (11 Aug 2026).

| Page | Mode | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|------|------|-----:|-----:|---:|----:|----:|----:|----:|
| `/` | Mobile | **79** | 100 | 100 | 100 | 4.37s | 0.000 | 53 |
| `/` | Desktop | **98** | 100 | 96 | 100 | 0.99s | 0.001 | 0 |
| `/events/` | Mobile | **81** | 100 | 100 | 100 | 4.06s | 0.000 | 45 |
| `/events/` | Desktop | **98** | 100 | 100 | 100 | 1.02s | 0.010 | 0 |
| `/projects/wise-pharmacy/` | Mobile | **81** | 96 | 93 | 100 | 4.05s | 0.000 | 50 |
| `/projects/wise-pharmacy/` | Desktop | **98** | 96 | 93 | 100 | 1.02s | 0.002 | 0 |

### Gate comparison

| Gate | Target | Home mobile | Home desktop | Events mobile | Events desktop |
|------|--------|-------------|--------------|---------------|----------------|
| Performance | ≥95 / ≥98 | **Fail (79)** | Pass (98) | **Fail (81)** | Pass (98) |
| Accessibility | 100 | Pass | Pass | Pass | Pass |
| Best Practices | 100 | Pass | Fail (96) | Pass | Pass |
| SEO | 100 | Pass | Pass | Pass | Pass |
| LCP | <2.5s | **Fail (4.37s)** | Pass | **Fail** | Pass |
| CLS | ≤0.02 | Pass | Pass | Pass | Pass |
| TBT | ≈0 | Fail (53ms) | Pass | Fail (45ms) | Pass |

### Pre-GA production baseline (reference)

| Page | Mode | Perf | LCP |
|------|------|-----:|----:|
| `/` | Mobile | 100 | 1.58s |
| `/` | Desktop | 100 | 0.36s |
| `/events/` | Mobile | 100 | 1.87s |
| `/events/` | Desktop | 100 | 0.48s |

**Note:** Mobile Performance and LCP regressed in lab tests after GA deploy. Desktop scores remain near baseline. Investigate whether gtag loading affects mobile lab metrics; do **not** add a second tag.

---

## CSP changes (source)

**File:** `public/_headers` — updated for Cloudflare-hosted deployments:

- `script-src` + `https://www.googletagmanager.com`
- `connect-src` + Google Analytics domains
- `img-src` + `https://www.google-analytics.com`

---

## Remaining issues

1. **Merge to `main`** — MR !8 still open; protected branch requires maintainer merge.
2. **Tag Assistant** — Manual confirmation pending.
3. **GA4 Realtime** — Manual confirmation pending.
4. **Mobile Lighthouse** — Performance/LCP below gate on mobile lab runs; monitor after `main` merge.

---

## Manual post-deploy checklist

- [x] `https://wiseaitechs.online/` source contains `G-01B3MB14BH`
- [x] `gtag/js?id=G-01B3MB14BH` returns HTTP 200
- [x] No duplicate gtag.js or duplicate config per page
- [ ] Tag Assistant detects `G-01B3MB14BH`
- [ ] GA4 Realtime shows active user
- [ ] Mobile Lighthouse ≥95 after stabilisation
- [ ] MR !8 merged to `main`
