# 09 — SEO Audit

> **Status:** Phase 0 audit — documentation only.

---

## Summary

| Area | Status |
|------|--------|
| Unique `<title>` per page | ✓ |
| Meta description | ✓ Basic |
| Canonical URLs | ✗ |
| Open Graph | ✗ |
| Twitter Cards | ✗ |
| Structured data (JSON-LD) | ✗ |
| `robots.txt` | ✗ |
| `sitemap.xml` | ✗ |
| `manifest.webmanifest` | ✗ |
| Semantic HTML | 🟡 Partial |
| Image alt text | 🟡 Partial |
| Internal linking | ✓ Good |
| Mobile-friendly viewport | ✓ |
| HTTPS | Depends on host |
| Site URL config | ⚠ Mismatch |

**Estimated Lighthouse SEO:** 75–85 (not 100 until metadata infrastructure added)

---

## Site URL Configuration

**`astro.config.mjs`:**
```js
site: 'https://wiseaitechs.com'
```

**Production target (per requirements):**
```
https://wiseaitechs.online
```

**Impact:** Astro uses `site` for:
- Canonical URL generation (when `@astrojs/sitemap` added)
- `astro:url` absolute URL helpers
- RSS/OG absolute paths

**Action:** Make `site` configurable via environment variable defaulting to `https://wiseaitechs.online`.

---

## Page-Level Metadata Audit

### Homepage (`/`)

| Tag | Value |
|-----|-------|
| `<title>` | WiseAitechs — Wise AI Techs for all medicos |
| `<meta name="description">` | AI tools and education for doctors, built in a real clinic in Kottayam, Kerala. |
| `<h1>` | Doctors can build with AI. |
| `lang` | en |

**Missing:** og:title, og:description, og:image, og:url, twitter:card, canonical, JSON-LD

### Project Pages (`/projects/{slug}`)

| Page | Title | Description |
|------|-------|-------------|
| wise-pharmacy | Wise Pharmacy — WiseAitechs | From `lead` frontmatter |
| whims | WHIMS — WiseAitechs | From `lead` |
| wise-holoscan | Wise HoloScan — WiseAitechs | From `lead` |
| voice-lens | Voice Lens — WiseAitechs | From `lead` |

**Missing:** Unique OG images per project, SoftwareApplication schema, breadcrumb schema

### Work With Us

| Tag | Value |
|-----|-------|
| Title | Work with us — WiseAitechs |
| Description | Tell us what your clinic needs and we'll build a custom AI tool for you. |

### 404

| Tag | Value |
|-----|-------|
| Title | Page not found — WiseAitechs |
| Description | Default (homepage description) — should override |

---

## Content SEO Strengths

1. **Clear value proposition** in H1 and hero copy
2. **Keyword-rich natural language** — doctors, clinic, AI, Kerala, medical
3. **Project pages** with unique titles and descriptions per tool
4. **Internal links** from homepage cards to project detail pages
5. **Meaningful URL slugs** — `/projects/wise-pharmacy` not `/p/1`
6. **Static HTML** — fully crawlable, no client-side routing

---

## Content SEO Weaknesses

| Issue | Impact |
|-------|--------|
| No blog/content marketing section | Fewer long-tail keyword opportunities |
| Module content hardcoded in HTML | Not easily expandable |
| `githubUrl: "#"` on all projects | Broken external signals |
| No FAQ schema | Misses rich result opportunity |
| Single `lang="en"` | Malayalam/Hindi content only in body copy |
| `#about` section missing | Weak "about" keyword targeting |
| No `hreflang` | N/A unless multilingual pages added |

---

## Technical SEO Gaps

### robots.txt (missing)

Recommended:
```
User-agent: *
Allow: /

Sitemap: https://wiseaitechs.online/sitemap-index.xml
```

### sitemap.xml (missing)

Install `@astrojs/sitemap` integration:
- Auto-generates from static routes + content collection paths
- Requires correct `site` in `astro.config.mjs`

### Canonical URLs (missing)

Add to `BaseLayout`:
```html
<link rel="canonical" href={canonicalURL} />
```
Use `Astro.url` + `site` config.

### Open Graph (missing)

Minimum set per page:
```html
<meta property="og:type" content="website" />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonicalURL} />
<meta property="og:image" content={ogImage} />
<meta property="og:site_name" content="WiseAitechs" />
<meta property="og:locale" content="en_IN" />
```

**Default OG image:** Create `public/og-default.jpg` (1200×630) from brand assets.

### Twitter Cards (missing)

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={ogImage} />
```

### Web Manifest (missing)

For PWA-lite installability and Lighthouse best practices:
```json
{
  "name": "WiseAitechs",
  "short_name": "WiseAitechs",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#101828",
  "theme_color": "#243E8F",
  "icons": [...]
}
```

---

## Structured Data Recommendations

### Organization (all pages — in BaseLayout)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "WiseAitechs",
  "url": "https://wiseaitechs.online",
  "logo": "https://wiseaitechs.online/assets/logo-icon.png",
  "description": "Wise AI Techs for all medicos",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kottayam",
    "addressRegion": "Kerala",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.instagram.com/wiseaitechs",
    "https://www.facebook.com/people/Wiseaitechs/61572366182699/"
  ]
}
```

### WebSite + SearchAction (homepage)

```json
{
  "@type": "WebSite",
  "name": "WiseAitechs",
  "url": "https://wiseaitechs.online"
}
```

### SoftwareApplication (project pages)

```json
{
  "@type": "SoftwareApplication",
  "name": "Wise Pharmacy",
  "description": "...",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
}
```

### Course (module section — homepage)

```json
{
  "@type": "Course",
  "name": "Module 02 — Practical LLM productivity",
  "provider": { "@type": "Organization", "name": "WiseAitechs" }
}
```

### BreadcrumbList (project pages)

```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "..." },
    { "@type": "ListItem", "position": 2, "name": "Tools", "item": ".../#tools" },
    { "@type": "ListItem", "position": 3, "name": "Wise Pharmacy" }
  ]
}
```

---

## Image SEO

| Image | Alt text | Issue |
|-------|----------|-------|
| Hero logo-full | Descriptive ✓ | No filename SEO (OK — alt matters more) |
| logo-mono | Empty alt ✓ decorative | — |
| logo-icon | "WiseAitechs mark" ✓ | — |
| Project gallery | Label in overlay only | No `alt` on images (gradients currently) |

---

## Link Audit

| Link | Status |
|------|--------|
| Internal page links | ✓ Working |
| `/#about` | ✗ Broken anchor |
| `/#tools`, `/#modules`, `/#community` | ✓ Valid |
| WhatsApp community | ✓ External, live |
| Instagram, Facebook | ✓ Live URLs |
| YouTube, LinkedIn, Google Business | ✗ `href="#"` |
| GitHub (all projects) | ✗ `href="#"` |
| Docs (all projects) | ✗ `href="#"` |

---

## SEO Implementation Priority

### P0
1. Fix `site` URL → `wiseaitechs.online` (configurable)
2. Add `@astrojs/sitemap` + `robots.txt`
3. Create `SeoHead.astro` with canonical, OG, Twitter
4. Default OG image asset

### P1
5. Organization + WebSite JSON-LD in layout
6. SoftwareApplication schema on project pages
7. Fix broken links (social placeholders, GitHub URLs)
8. Unique 404 meta description

### P2
9. BreadcrumbList schema
10. Course schema for modules
11. FAQ section with FAQPage schema (optional content addition)

---

## Domain Migration Note

If `wiseaitechs.com` remains active, configure **301 redirects** to `wiseaitechs.online` at DNS/hosting level to preserve any existing search equity.
