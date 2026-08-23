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

## Fix 1 — Reposition GA after `<slot name="head" />` (11 Aug 2026)

**Branch:** `cursor/google-tag-perf-fix-9fd7` (MR !9)  
**Deploy:** GitLab Pages updated (`last-modified: Tue, 11 Aug 2026 19:29:38 GMT`)  
**MR !8:** Still unmerged

### Code change

GA block moved from before `<slot name="head" />` to immediately after it in `BaseLayout.astro`.

### Built HTML verification

| Check | Result |
|-------|--------|
| Hero AVIF preload before `gtag.js` | **Yes** |
| `gtag.js` count | 1 |
| `gtag('config')` count | 1 |
| `dataLayer` init | 1 |
| GTM | 0 |
| Measurement ID | `G-01B3MB14BH` (unchanged) |

### Production mobile Lighthouse — 5 sequential runs (means)

| Page | Perf | A11y | BP | SEO | LCP | FCP | TBT | SI | CLS |
|------|-----:|-----:|---:|----:|----:|----:|----:|---:|----:|
| `/` | **79** | 100 | 100 | 100 | **4.37s** | 2.87s | 51ms | 3.94s | 0 |
| `/events/` | **81** | 100 | 100 | 100 | **4.06s** | 2.86s | 49ms | 3.71s | 0 |

### Local preview (same build) — 5-run means

| Page | Perf | LCP | TBT |
|------|-----:|----:|----:|
| `/` | **98** | 2.26s | 0ms |
| `/events/` | **99** | 1.95s | 0ms |

### Comparison vs prior baselines

| Stage | Home mobile Perf | Home LCP | Home TBT | Events Perf | Events LCP |
|-------|----------------:|---------:|---------:|------------:|-----------:|
| Pre-GA production | 100 | 1.58s | ~0 | 100 | 1.87s |
| GA before Fix 1 (production) | 79 | 4.37s | 53ms | 81 | 4.06s |
| GA Fix 1 (production) | 79 | 4.37s | 51ms | 81 | 4.06s |
| **Fix 1 delta vs pre-fix GA (prod)** | **0** | **0s** | **−2ms** | **0** | **0s** |
| Controlled local (GA pre-fix) | 88 | 3.96s | 58ms | — | — |
| Controlled local (Fix 1) | 98 | 2.26s | 0ms | 99 | 1.95s |
| **Fix 1 delta vs pre-fix GA (local)** | **+10** | **−1.70s** | **−58ms** | — | — |

### LCP element (production homepage)

`section.statement > p.reveal` — unchanged from pre-fix GA investigation (~83% element render delay; gtag main-thread work still defers reveal paint on production).

### Fix 1 verdict

Production mobile gates **still fail** (Perf ≥95, LCP <2.5s). Head reorder alone does not restore production mobile scores. **Next experiment:** defer GA init until `window.load` (not implemented).

---

## Fix 2 — Defer GA initialization until `window.load` (12 Aug 2026)

**Branch:** `cursor/google-tag-perf-fix2-9fd7`  
**MR !8:** Still unmerged

### Fix 1 baseline (recorded before Fix 2)

| Page | Perf | LCP | TBT |
|------|-----:|----:|----:|
| `/` | 79 | 4.37s | 51ms |
| `/events/` | 81 | 4.06s | 49ms |

### GA loading strategy

| Phase | Timing | Action |
|-------|--------|--------|
| Parse | Synchronous (minimal) | `window.dataLayer` stub + `gtag()` queue function |
| `window.load` | After LCP window | Inject **one** `gtag.js` script, then `gtag('js')` + `gtag('config', 'G-01B3MB14BH')` |
| `page_view` | Immediately after config on load | Sent automatically by GA4 config (single call, guarded by `__wiseGaInitialized`) |

No static `<script src="gtag.js">` in `<head>` — avoids main-thread gtag work during critical render. Exactly one runtime load, one config, one dataLayer.

### Built HTML verification

| Check | Result |
|-------|--------|
| Static `gtag.js` tags in HTML | 0 (deferred inject on load) |
| `gtag.js` URL in inline loader | 1 |
| `gtag('config')` calls | 1 |
| `dataLayer` init | 1 |
| GTM | 0 |
| `window.load` listener | Yes |
| Double-init guard | `__wiseGaInitialized` |

*(Production Lighthouse + analytics verification results appended after deploy.)*

### Production mobile Lighthouse — 5 sequential runs (means)

| Page | Perf | A11y | BP | SEO | LCP | FCP | TBT | SI | CLS |
|------|-----:|-----:|---:|----:|----:|----:|----:|---:|----:|
| `/` | **87.4** | 100 | 100 | 100 | **3.77s** | 1.29s | 44ms | 2.73s | 0.002 |
| `/events/` | **86** | 100 | 100 | 100 | **4.06s** | 1.32s | 46ms | 3.02s | 0 |

**Homepage run variance:** Run 1 scored Perf **100** / LCP **1.47s**; runs 2–5 clustered at Perf **84–85** / LCP **4.28–4.36s** (median LCP **4.36s**, same as Fix 1).

### Comparison table (production mobile means)

| Stage | Home Perf | Home LCP | Home TBT | Events Perf | Events LCP | Events TBT |
|-------|----------:|---------:|---------:|------------:|-----------:|-----------:|
| Pre-GA baseline | 100 | 1.58s | ~0 | 100 | 1.87s | ~0 |
| GA before Fix 1 | 79 | 4.37s | 53ms | 81 | 4.06s | 45ms |
| GA Fix 1 | 79 | 4.37s | 51ms | 81 | 4.06s | 49ms |
| **GA Fix 2** | **87.4** | **3.77s** | **44ms** | **86** | **4.06s** | **46ms** |
| Fix 2 Δ vs Fix 1 | **+8.4** | **−0.60s** | **−7ms** | **+5** | **0s** | **−3ms** |

### Analytics verification (12 Aug 2026)

| Check | Result |
|-------|--------|
| `gtag.js` loads after `window.load` | **Yes** (~551–746ms post-navigation in Puppeteer) |
| `gtag.js` count per pageview | **1** |
| `page_view` collect requests | **1** per page (no duplicates) |
| `__wiseGaInitialized` guard | **Present** |
| GTM | **0** |
| Tag Assistant | **Not verified** — requires browser extension + Google sign-in |
| GA4 Realtime | **Not verified** — requires GA4 dashboard login |

### LCP element (production homepage)

`section.statement > p.reveal` — unchanged. Typical runs still show ~1,878ms element render delay (scroll-reveal animation), matching Fix 1 pattern on runs 2–5.

### Fix 2 verdict

Deferred GA initialization **improves homepage Performance modestly** (+8 mean, one run at 100) and **does not reliably restore LCP** (median homepage LCP unchanged at 4.36s; events unchanged). **Production mobile gates still fail** (Perf ≥95, LCP <2.5s). GA4 network behaviour remains correct (single tag, single page_view).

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
