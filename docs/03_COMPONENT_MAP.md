# 03 — Component Map

> **Status:** Phase 0 audit — documentation only.

---

## Component Inventory

```
src/
├── layouts/
│   └── BaseLayout.astro .............. Shell: head, header, footer, reveal script
├── components/
│   ├── Header.astro .................. Sticky nav + scroll state
│   ├── Footer.astro .................. Site + social links
│   ├── AnnouncementBar.astro ......... Marquee ticker
│   └── ProjectCard.astro ............. Tool showcase card
└── pages/
    ├── index.astro ................... Homepage (sections + 3D robot + hand animation)
    ├── work-with-us.astro ............ Lead form page
    ├── 404.astro ..................... Error page
    └── projects/[slug].astro ......... Dynamic project template
```

---

## Layout Components

### `BaseLayout.astro`

| Prop | Default | Purpose |
|------|---------|---------|
| `title` | WiseAitechs — Wise AI Techs for all medicos | `<title>` |
| `description` | AI tools and education for doctors… | `<meta name="description">` |

**Renders:**
- `<html lang="en">`
- `<head>` — charset, viewport, title, description, Google Fonts, favicon
- `<body>` — AnnouncementBar → Header → `<slot>` → Footer
- Global reveal `IntersectionObserver` script

**Dependencies:** `global.css`, Header, Footer, AnnouncementBar

**Gaps:** No OG tags, canonical, manifest link, skip link, structured data

---

### `Header.astro`

| Element | Class | Behavior |
|---------|-------|----------|
| `<header>` | `site-header` | Sticky top, blur backdrop |
| Logo link | `nav-logo` | Icon + brand name → `/` |
| Nav links | `navlinks` | Anchor + page links |
| CTA | `btn btn-primary` | WhatsApp community |

**Client script:** Toggles `.scrolled` class when `scrollY > 8`

**Responsive:** `.navlinks { display: none }` at ≤860px — **no mobile menu replacement**

**Data source:** `site.json → brand`

---

### `Footer.astro`

| Section | Content |
|---------|---------|
| Logo row | Brand + site nav links |
| Social row | Instagram, Facebook, YouTube, LinkedIn, Google Business |
| Bottom bar | Location + copyright |

**Data source:** `site.json → brand`

---

### `AnnouncementBar.astro`

| Prop (implicit) | Source |
|-----------------|--------|
| `show` | `site.announcements.show` |
| `items` | `site.announcements.items[]` |

**Behavior:**
- Filters empty items
- Duplicates items for seamless CSS marquee loop
- Falls back to `nextCourse` if `announcements` block missing
- Each item: optional `label`, `text`, `cta`, `link`

**Animation:** CSS `@keyframes marquee` 30s linear infinite; pauses on hover

**Accessibility note:** Continuous motion; reduced-motion mode shows only first item

---

## UI Components

### `ProjectCard.astro`

| Prop | Type | Purpose |
|------|------|---------|
| `name` | string | Cover overlay title |
| `slug` | string | Link target `/projects/{slug}` |
| `coverColor` | blue \| red \| navy | Gradient class |
| `teaserProblem` | string | "The problem" copy |
| `teaserChange` | string | "What changes" copy |

**Renders:** `<a class="ai-card reveal">` with gradient cover + body

**Interactions:**
- CSS hover lift + shadow
- Homepage robotic hand intercepts click (desktop, motion enabled)
- `view-project` arrow slides on hover

**Scoped styles:** Self-contained in component `<style>` block

---

## Page-Specific Sections (Homepage — `index.astro`)

These are **not extracted components** but repeatable section patterns:

| Section | ID | Key classes | Content source |
|---------|-----|-------------|----------------|
| 3D Robot | — | `#robot-wrap`, `#robot-canvas` | Inline Three.js script |
| Robotic Hand | — | `#robo-hand` | Inline SVG + click handler |
| Hero | — | `.hero`, `.hero-anim` | Hardcoded + `site.json` for CTA URL |
| Statement | — | `.statement` | Hardcoded copy |
| Tools Showcase | `#tools` | `.section`, `.grid3` | `ProjectCard` × N from collection |
| Build Band | — | `.build-band` | Hardcoded CTA |
| Modules | `#modules` | `.module-card` | Hardcoded + `nextCourse` date |
| Workflow | — | `.workflow`, `.wf-step` | Hardcoded 3 steps |
| Community | `#community` | `.community` | Hardcoded + WhatsApp URL |
| Final CTA | — | `.final-cta` | Hardcoded |

---

## Page-Specific Sections (Project Detail — `[slug].astro`)

| Section | Condition | Key elements |
|---------|-----------|--------------|
| Breadcrumb | always | `← All projects` → `/#tools` |
| Meta tags | always | `.tag` pills |
| Project head | always | Logo, H1, lead, CTAs |
| Cover banner | always | Gradient or `cover` image |
| Overview | always | Rendered markdown `<Content />` |
| Features | `features.length > 0` | 2-column grid |
| Gallery | `gallery.length > 0` | 3-column shots + lightbox |
| Updates | `updates.length > 0` | Timeline |
| Documentation | `docsUrl` set | Link block |
| CTA band | always | Community join |
| Lightbox | always (DOM) | `#lb` modal |

**Client script:** Gallery lightbox open/close (click, Escape, backdrop)

---

## Page-Specific Sections (Work With Us — `work-with-us.astro`)

| Section | ID | Purpose |
|---------|-----|---------|
| Form card | `#form-card` | Lead capture form |
| Sidebar | `.ww-side` | WhatsApp alternative + bullet points |
| Thank you | `#thanks` | Success state (hidden until submit) |

**Form fields:** name*, phone*, email, address, requirement*, specs

**Client script:** Validation, POST to Apps Script (`no-cors`), WhatsApp fallback

---

## Shared Design Primitives (Global CSS)

| Class | Purpose |
|-------|---------|
| `.btn` | Base button/link button |
| `.btn-primary` | Navy filled |
| `.btn-secondary` | White outlined |
| `.btn-glow` | Gradient + shadow CTA |
| `.btn-sm` | Smaller pill button (modules) |
| `.wrap` | 1200px max-width container |
| `.caption` | Uppercase section label |
| `.reveal` | Scroll-triggered fade-up |
| `.pill` | Status badge (done/active/soon) |
| `.tag` | Project meta tag |

---

## Component Reuse Opportunities (Implementation Phase)

| Pattern | Current state | Recommendation |
|---------|---------------|----------------|
| Section head (caption + h2) | Duplicated inline | Extract `SectionHead.astro` |
| CTA band (navy rounded) | Duplicated on index + slug | Extract `CtaBand.astro` |
| Module card | Inline in index | Extract `ModuleCard.astro` |
| Form field | Inline in work-with-us | Extract `FormField.astro` |
| SEO head tags | Missing | Extract `SeoHead.astro` |
| Event card | Does not exist | New component for events system |

---

## Dependency Graph

```
BaseLayout
├── AnnouncementBar ← site.json
├── Header ← site.json
├── [Page Content]
│   ├── index.astro
│   │   ├── ProjectCard ← content collection
│   │   └── Three.js (client bundle)
│   ├── [slug].astro ← content collection + site.json
│   ├── work-with-us.astro ← site.json
│   └── 404.astro
└── Footer ← site.json
```

---

## Scripts per Page

| Page | Bundled JS | Inline JS |
|------|-----------|-----------|
| `/` | Three.js (~503 KB) + header + reveal | Robotic hand handler |
| `/projects/*` | header + reveal + lightbox | — |
| `/work-with-us` | header + reveal | Form handler |
| `/404` | header + reveal | — |
