# 02 — Information Architecture

> **Status:** Phase 0 audit — documentation only.

---

## Site Map

```
wiseaitechs.online (target)
│
├── / ........................... Homepage (keynote scroll experience)
│   ├── #tools .................. Tools & systems showcase (in-page)
│   ├── #modules ................ Educational modules (in-page)
│   ├── #community .............. Community CTA (in-page)
│   └── #about .................. ⚠ LINKED but NOT IMPLEMENTED
│
├── /projects/
│   ├── wise-pharmacy/ .......... Project detail
│   ├── whims/ ................. Project detail
│   ├── wise-holoscan/ ......... Project detail
│   └── voice-lens/ ............ Project detail
│
├── /work-with-us/ .............. Custom tool lead capture form
│
└── /404 ........................ Not found page
```

**Planned additions (implementation phase):**

```
├── /events/ .................... Event listing (new)
├── /events/[slug]/ ............. Event detail (new)
├── /events/register/ ........... Registration form (new)
├── /events/success/ ............ Registration success (new)
└── /contact/ ................... Contact hub (new — or extend work-with-us)
```

---

## Navigation Structure

### Primary Navigation (Header)

| Label | Target | Type |
|-------|--------|------|
| Logo + brand name | `/` | Internal |
| Tools | `/#tools` | Anchor |
| Sessions | `/#modules` | Anchor |
| Community | `/#community` | Anchor |
| Work with us | `/work-with-us` | Internal page |
| About | `/#about` | ⚠ Broken anchor |
| Join community (CTA) | WhatsApp invite URL | External |

### Footer Navigation

Mirrors header links plus social:

| Group | Links |
|-------|-------|
| Site | Tools, Sessions, Community, Work with us, About |
| Social | Instagram, Facebook, YouTube†, LinkedIn†, Google Business† |

† = currently `href="#"` placeholders in `site.json`

### Announcement Bar

Rotating marquee items from `site.json → announcements.items`:

1. New course → WhatsApp
2. Webinar → WhatsApp
3. Custom build → `/work-with-us`

---

## Content Types

### 1. Global Site Config (`site.json`)

| Section | Fields | Edited by |
|---------|--------|-----------|
| `brand` | name, tagline, location, communityUrl, social | Site owner |
| `announcements` | show, items[] | Site owner |
| `nextCourse` | show, name, when, where, cta, link | Site owner |
| `forms` | leadEndpoint, whatsappNumber, whatsappPrefill | Site owner |

### 2. Projects Collection (`src/content/projects/*.md`)

| Field | Type | Used on |
|-------|------|---------|
| `name` | string | Card + detail H1 |
| `order` | number | Homepage sort order |
| `status` | live \| beta \| soon | Schema only (not rendered) |
| `coverColor` | blue \| red \| navy | Card gradient |
| `cover` | optional image path | Detail banner |
| `lead` | string | Meta description + detail lead |
| `tags` | string[] | Detail tags |
| `githubUrl` | optional | CTA button |
| `docsUrl` | optional | Documentation link |
| `teaserProblem` | string | Card "The problem" |
| `teaserChange` | string | Card "What changes" |
| `features` | {title, detail}[] | Detail features grid |
| `gallery` | {label, src?}[] | Detail screenshots |
| `updates` | {date, title, note}[] | Detail timeline |
| Body markdown | prose | Detail overview |

### 3. Hardcoded Homepage Content

Educational modules (Module 01–03) and workflow steps are **inline in `index.astro`**, not in a content collection. Future improvement: extract to `site.json` or a `modules` collection.

---

## Page-Level Information Hierarchy

### Homepage

```
h1: Doctors can build with AI.          ← single page H1 ✓
  h2: Tools & systems showcase
  h2: Need a tool built around your clinic?
  h2: Educational modules
    h3: Module 01 / 02 / 03
  h2: From stranger to builder, in three steps
    h4: Step titles (×3)
  h2: Doctors invite doctors.
  h2: Ready to build your first system?
```

### Project Detail

```
h1: {Project name}                       ← single page H1 ✓
  h2: Overview
  h2: Features
  h2: Screenshots
  h2: Updates
  h2: Documentation (conditional)
  h2: Want help setting it up?
```

### Work With Us

```
h1: Tell us what you need. We'll build it.
  h3: Prefer to talk? (sidebar)
  h2: Got it — thank you. (success state, hidden initially)
```

### 404

```
(div): 404 (visual, not semantic heading level)
h1: This page wandered off.
```

---

## Cross-Linking Patterns

| From | To | Mechanism |
|------|-----|-----------|
| Homepage cards | `/projects/{slug}` | `<a class="ai-card">` |
| Project detail | `/#tools` | Breadcrumb "← All projects" |
| Project detail | GitHub, community | CTA buttons |
| Homepage build band | `/work-with-us` | Button |
| Announcement bar | WhatsApp, `/work-with-us` | Inline links |
| All pages | WhatsApp community | Header CTA, multiple section CTAs |
| Footer | Social profiles | External links |

---

## URL Conventions

- **Trailing slash:** Astro `trailingSlash: ignore` — both `/projects/whims` and `/projects/whims/` work
- **Build format:** `directory` — outputs `/projects/whims/index.html`
- **Canonical base:** Should be `https://wiseaitechs.online` (not yet configured)
- **No i18n routes** — single `lang="en"` on `<html>`

---

## Search & Discovery Gaps

| Missing | Impact |
|---------|--------|
| `sitemap.xml` | Search engines cannot auto-discover all routes |
| `robots.txt` | No crawl directives |
| Structured data (JSON-LD) | No rich results for Organization, Course, SoftwareApplication |
| Open Graph / Twitter Cards | Poor social sharing previews |
| `#about` section | Broken nav link, incomplete IA |
| Events section | Requested feature — not in current IA |

---

## Recommended IA Additions (Implementation Phase)

1. **`#about` section** on homepage OR dedicated `/about` page — resolve broken nav
2. **`/events`** subtree — event cards, detail, registration, success
3. **`/contact`** — unified contact hub (form + WhatsApp + email + maps placeholder)
4. **Mobile navigation** — hamburger/drawer (currently nav links hidden ≤860px)
5. **Breadcrumbs** on `/work-with-us` and future pages
