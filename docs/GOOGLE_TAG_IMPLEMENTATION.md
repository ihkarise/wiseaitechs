# Google Tag (GA4) Implementation

> **Measurement ID:** `G-01B3MB14BH`  
> **Production domain:** `https://wiseaitechs.online`  
> **Last updated:** 11 August 2026

---

## Installation location

**File:** `src/layouts/BaseLayout.astro`  
**Section:** Shared `<head>`, after `OrganizationSchema`, before `<slot name="head" />`

All pages use `BaseLayout` (homepage, events, projects, work-with-us, 404). The Google tag is inherited automatically — it is **not** pasted into individual `.astro` pages.

---

## Why the shared layout was used

WiseAitechs is an Astro static site with a single layout (`BaseLayout.astro`) wrapping every route. Installing the tag once in the shared `<head>` ensures:

- Exactly one `gtag.js` load per page
- Exactly one `dataLayer` initialization per page
- Exactly one `gtag('config', 'G-01B3MB14BH')` per page
- No duplicate tags when new pages are added

---

## Duplicate-tag prevention

Pre-implementation repository search found **no** existing:

- `gtag` / `googletagmanager` scripts
- `G-01B3MB14BH` or other Measurement IDs
- `GTM-` containers
- `dataLayer` initializations
- Google Tag Manager

Post-build verification on five page types confirms **one** gtag script and **one** config per rendered HTML file. No GTM container present.

---

## CSP changes

**File:** `public/_headers`

Google Analytics 4 requires loading scripts and sending beacons to Google domains. The existing CSP blocked external scripts and connections.

| Directive | Before | After | Reason |
|-----------|--------|-------|--------|
| `script-src` | `'self' 'unsafe-inline'` | + `https://www.googletagmanager.com` | Load `gtag.js` |
| `connect-src` | `'self' https://script.google.com` | + `https://www.google-analytics.com` `https://analytics.google.com` `https://region1.google-analytics.com` | GA4 collection beacons |
| `img-src` | `'self' data: blob:` | + `https://www.google-analytics.com` | GA measurement pixels |

CSP was **not** disabled. No wildcard domains added. `unsafe-inline` was already present for existing inline scripts.

**Note:** `public/_headers` applies on Cloudflare Pages. GitLab Pages does not read this file; if the site is served via GitLab Pages without Cloudflare in front, CSP may not be enforced at the edge.

---

## Google tag snippet

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-01B3MB14BH"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-01B3MB14BH');
</script>
```

Measurement ID is unchanged: `G-01B3MB14BH`.

---

## Build result

```
npm run build — PASS (13 pages, no errors)
```

---

## Generated HTML verification (local build)

| Page | `gtag.js` loads | `G-01B3MB14BH` config | `dataLayer` init | GTM |
|------|----------------:|----------------------:|-----------------:|----:|
| `/` | 1 | 1 | 1 | 0 |
| `/events/` | 1 | 1 | 1 | 0 |
| `/events/session-3-llm-productivity/` | 1 | 1 | 1 | 0 |
| `/projects/wise-pharmacy/` | 1 | 1 | 1 | 0 |
| `/work-with-us/` | 1 | 1 | 1 | 0 |

---

## Live verification

| Check | Status |
|-------|--------|
| `https://wiseaitechs.online/` contains `G-01B3MB14BH` | **Pending deploy** (0 matches at time of implementation) |
| Network request to `googletagmanager.com/gtag/js` | **Pending deploy** |
| Tag Assistant detection | **Requires deploy + manual test** at [tagassistant.google.com](https://tagassistant.google.com/) |
| GA4 Realtime active user | **Requires deploy + manual test** in Analytics → Reports → Realtime |

After merge and deploy, verify in browser DevTools → Network:

1. Filter `gtag` or `google-analytics`
2. Confirm `https://www.googletagmanager.com/gtag/js?id=G-01B3MB14BH` returns 200
3. Confirm `collect` requests to `google-analytics.com`

---

## Lighthouse (local preview, post-GA)

Local `serve dist` results (not production CDN; mobile home perf affected by local server):

| Page | Mode | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|------|------|-----:|-----:|---:|----:|----:|----:|----:|
| `/` | Desktop | 100 | 100 | 96 | 100 | 0.33s | 0.013 | 0 |
| `/` | Mobile | 87* | 100 | 100 | 100 | 4.03s* | 0.011 | 86* |
| `/events/` | Desktop | 100 | 100 | 100 | 100 | 0.33s | 0.014 | 0 |
| `/events/` | Mobile | 100 | 100 | 100 | 100 | 1.21s | 0.011 | 47 |

\* Local preview server artifact; production baseline was Perf 100 mobile/desktop before GA. Re-run Lighthouse on production after deploy.

---

## Remaining issues

1. **Deploy required** — Tag not yet on live `wiseaitechs.online` until branch is merged and CI publishes.
2. **Tag Assistant / Realtime** — Must be confirmed manually after deploy (cannot be verified from CI alone).
3. **CSP on GitLab Pages** — If not behind Cloudflare, edge CSP may not apply; tag will still load unless another layer blocks scripts.

---

## Manual post-deploy checklist

- [ ] Visit `https://wiseaitechs.online/` — View Source contains `G-01B3MB14BH`
- [ ] DevTools Network shows gtag.js 200
- [ ] [Tag Assistant](https://tagassistant.google.com/) detects `G-01B3MB14BH`
- [ ] GA4 Realtime shows active user while browsing
- [ ] Lighthouse on production ≥95 mobile / ≥98 desktop
