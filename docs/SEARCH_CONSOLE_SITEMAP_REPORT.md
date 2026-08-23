# Search Console Sitemap Report

> **Domain:** `https://wiseaitechs.online`  
> **Search Console property:** `sc-domain:wiseaitechs.online`  
> **Last updated:** 11 August 2026

---

## Current sitemap URL

```
https://wiseaitechs.online/sitemap-index.xml
```

Child sitemap:

```
https://wiseaitechs.online/sitemap-0.xml
```

---

## Sitemap structure

| Layer | File | Purpose |
|-------|------|---------|
| Index | `sitemap-index.xml` | Points to `sitemap-0.xml` |
| Child | `sitemap-0.xml` | Lists all indexable production URLs |

Generated at build time by `@astrojs/sitemap` in `astro.config.mjs`.

---

## URL count

| State | Count |
|-------|------:|
| Before success-page exclusion | 12 |
| **After success-page exclusion** | **11** |

### Indexable URLs in sitemap (11)

| URL | Category |
|-----|----------|
| `https://wiseaitechs.online/` | Homepage |
| `https://wiseaitechs.online/events/` | Events listing |
| `https://wiseaitechs.online/events/session-3-llm-productivity/` | Event detail |
| `https://wiseaitechs.online/events/clinic-systems-webinar/` | Event detail |
| `https://wiseaitechs.online/events/module-01-ai-images/` | Event detail (past) |
| `https://wiseaitechs.online/events/register/` | Event registration |
| `https://wiseaitechs.online/work-with-us/` | Contact / custom tool request |
| `https://wiseaitechs.online/projects/voice-lens/` | Project |
| `https://wiseaitechs.online/projects/whims/` | Project |
| `https://wiseaitechs.online/projects/wise-holoscan/` | Project |
| `https://wiseaitechs.online/projects/wise-pharmacy/` | Project |

---

## Excluded URLs

| URL | Reason | Still accessible? |
|-----|--------|-------------------|
| `/events/success/` | Registration confirmation — not a search landing page | Yes (user flow) |
| `/404` | Error page (`noindex` via layout) | Yes |

### Success page exclusion method

1. **`noindex`** — `BaseLayout` prop `noindex={true}` on `src/pages/events/success.astro` emits `<meta name="robots" content="noindex, nofollow">`.
2. **Sitemap filter** — `astro.config.mjs` excludes any URL containing `/events/success`.
3. **Not blocked in `robots.txt`** — Google may still crawl the URL; it should not index it.

---

## robots.txt status

**File:** `public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://wiseaitechs.online/sitemap-index.xml
```

- Allows crawling of public content
- References correct production sitemap
- **Not modified** in this task (no verified problem)

---

## Canonical status

All 11 sitemap URLs use self-referencing canonicals on `https://wiseaitechs.online`.

Verified at build time:

- No `wiseaitechs.com` references
- No `gitlab.io` references
- No `localhost` references
- Success page retains canonical for consistency but is `noindex`

---

## Search Console submission status

| Item | Status |
|------|--------|
| Property | `sc-domain:wiseaitechs.online` |
| Sitemap submitted | `https://wiseaitechs.online/sitemap-index.xml` |
| Last known GSC status | **"Couldn't fetch"** — 0 discovered pages |
| Independent HTTP verification | 200 OK, valid XML (prior audit) |

### Why no immediate sitemap rebuild was performed

The sitemap XML was already valid and publicly accessible. The "Couldn't fetch" status is often a **temporary Google-side fetch issue**, not proof the sitemap is broken. Per project instructions:

- Do not repeatedly resubmit the sitemap
- Do not create another property or sitemap file
- Allow Google time to retry

The only code change was **excluding `/events/success/`** from the indexable set — a content/SEO improvement, not a sitemap format fix.

---

## Recommended monitoring period

| When | Action |
|------|--------|
| **Days 1–3** | Check Search Console → Sitemaps for status change from "Couldn't fetch" |
| **Days 3–7** | Confirm discovered URL count approaches 11 after deploy |
| **Day 7+** | If still "Couldn't fetch", verify DNS/HTTPS from external tools (e.g. [Google Search Console URL Inspection](https://search.google.com/search-console)) — do not rebuild sitemap unless XML is actually broken |
| **After deploy** | Use URL Inspection on homepage and `/events/` to request indexing of key pages |

---

## Change log

| Date | Change |
|------|--------|
| 2026-08-11 | Excluded `/events/success/` from sitemap; added `noindex` to success page |
