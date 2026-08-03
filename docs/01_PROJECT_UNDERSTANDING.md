# 01 — Project Understanding

> **Status:** Phase 0 audit — documentation only. No production code modified.
> **Audit date:** 2026-08-03

---

## Executive Summary

**WiseAitechs** (`wiseaitechs-site`) is a **static marketing and storytelling website** for a medical AI education community founded by Dr. Libin Job in Kottayam, Kerala, India. It is built with **Astro 5** and ships as pre-rendered HTML/CSS/JS to `dist/`.

This is **not** a SaaS product dashboard. It is a **premium keynote-style scroll experience** that introduces doctors, clinics, and healthcare educators to live clinic-built AI tools, educational modules, and a WhatsApp community.

**Production target domain:** `https://wiseaitechs.online`  
**Current Astro `site` config:** `https://wiseaitechs.com` (needs alignment)

---

## Project Purpose

| Dimension | Detail |
|-----------|--------|
| **Primary goal** | Convert healthcare professionals into community members and custom-tool leads |
| **Secondary goal** | Showcase open-source / clinic-built tools (WHIMS, Wise Pharmacy, Voice Lens, Wise HoloScan) |
| **Tertiary goal** | Communicate the educational module roadmap (AI image gen → LLM productivity → Clinic Systems) |
| **Business model** | Free community + paid sessions + custom clinic tool builds |

The site tells a story: *"Doctors can build with AI"* → *"Here are tools already live"* → *"Here's how you learn"* → *"Join us"*.

---

## Target Audience

- Doctors (primary persona)
- Clinics and hospital administrators
- Healthcare educators
- Medical students interested in practical AI
- Healthcare startups seeking clinic-grade tooling patterns

Content is offered in **English, Malayalam, and Hindi** (stated in copy; site UI is English).

---

## Brand Identity (Preserve — Do Not Replace)

| Element | Value |
|---------|-------|
| **Name** | WiseAitechs |
| **Tagline** | Wise AI Techs for all medicos |
| **Location anchor** | Kottayam, Kerala, India |
| **Tone** | Confident, practical, doctor-to-doctor — not corporate SaaS |
| **Visual mood** | Clean medical-tech: deep navy, wise blue, accent glow, wise red announcements |
| **Typography** | Poppins (400–800 weights) |
| **Signature motion** | Scroll-driven reveals, hero stagger, 3D robot mascot (desktop), robotic hand card-tap animation |
| **Logos** | `logo-full.png` (hero), `logo-icon.png` (nav/footer), `logo-mono.png` (statement band) |

---

## Storytelling Flow (Homepage)

The homepage is a **single continuous scroll narrative**:

1. **Announcement bar** — marquee of live course/webinar/custom-build CTAs
2. **Sticky header** — navigation + "Join community"
3. **Hero** — full lockup logo, headline, subcopy, dual CTAs
4. **Statement band** (navy) — brand promise: every session ends with a working tool
5. **Tools showcase** (`#tools`) — project cards from content collection
6. **Build band** — custom clinic tool CTA → `/work-with-us`
7. **Educational modules** (`#modules`) — 3-card curriculum timeline
8. **Workflow** — 3-step onboarding (Join → Discuss → Session link)
9. **Community** (`#community`) — social proof + WhatsApp CTA
10. **Final CTA** — language/location reinforcement + community join
11. **Footer** — nav mirror + social links

**Design intent:** Each section reveals on scroll (`IntersectionObserver` + `.reveal` class), guiding the visitor downward like a product keynote.

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | Astro 5.x (SSG, `output: static`) |
| Language | TypeScript (strict config), JavaScript |
| Content | Astro Content Collections + Zod schema + Markdown |
| 3D | Three.js (homepage only, client-side) |
| Styling | Global CSS variables + scoped `<style>` blocks per page/component |
| Package manager | npm (`package-lock.json`) |
| CI/CD | GitLab CI → GitLab Pages (`.gitlab-ci.yml`) |
| External integrations | Google Apps Script (lead form), WhatsApp deep links |

---

## Configuration Model

All runtime content is driven by **`src/data/site.json`** — no `.env` files:

- `brand` — name, tagline, location, community URL, social links
- `announcements` — marquee items (label, text, cta, link)
- `nextCourse` — active session metadata (used in modules card + fallback announcements)
- `forms` — Google Apps Script endpoint, WhatsApp number/prefill

Project pages are driven by **`src/content/projects/*.md`** with typed frontmatter (see `src/content.config.ts`).

---

## Routing

| Route | File | Type |
|-------|------|------|
| `/` | `src/pages/index.astro` | Static |
| `/work-with-us` | `src/pages/work-with-us.astro` | Static |
| `/projects/[slug]` | `src/pages/projects/[slug].astro` | SSG (4 slugs) |
| `/404` | `src/pages/404.astro` | Static |

**Project slugs:** `wise-pharmacy`, `whims`, `wise-holoscan`, `voice-lens`

---

## JavaScript Architecture

| Script | Location | Scope | Purpose |
|--------|----------|-------|---------|
| Scroll reveal | `BaseLayout.astro` | All pages | IntersectionObserver fade-in |
| Header scroll state | `Header.astro` | All pages | Sticky shadow on scroll |
| Three.js robot | `index.astro` | Homepage | 3D mascot reacting to scroll/mouse |
| Robotic hand tap | `index.astro` (inline) | Homepage | Card click animation before navigation |
| Lightbox | `[slug].astro` | Project pages | Screenshot gallery modal |
| Lead form | `work-with-us.astro` (inline) | Work with us | Validation + POST to Apps Script / WhatsApp fallback |

**Key observation:** Three.js (~503 KB minified / ~127 KB gzip) loads on the homepage and is the dominant JS payload.

---

## CSS Architecture

- **Global tokens** in `src/styles/global.css` (`:root` CSS variables)
- **Shared utilities:** `.btn`, `.wrap`, `.caption`, `.reveal`, header/footer/announcement styles
- **Component-scoped styles:** `ProjectCard.astro`, page-level `<style>` blocks in `index.astro`, `[slug].astro`, `work-with-us.astro`
- **Responsive breakpoints:** primarily `860px`, `1024px`, `720px`, `430px`
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables animations, hides robot

---

## Assets

| Path | Files | Notes |
|------|-------|-------|
| `public/assets/` | 3 PNG logos | ~944 KB total uncompressed |
| `public/images/projects/` | *Not present yet* | Referenced in content schema but unused |
| `dist/_astro/` | Hashed CSS + JS bundles | Build output |

---

## External Dependencies

| Service | Usage | Required for local dev? |
|---------|-------|------------------------|
| Google Fonts (Poppins) | Typography | No (fallback stack exists) |
| Google Apps Script | Lead form POST | No (WhatsApp fallback) |
| WhatsApp | Community + form fallback | No (links only) |
| Instagram / Facebook | Footer social | No |
| YouTube / LinkedIn / Google Business | Placeholder `#` links | No |

---

## What This Project Is NOT

- Not a multi-page app with client routing
- Not a CMS-backed dynamic site (content is files in git)
- Not hosting the actual clinic tools (WHIMS, etc.) — only marketing pages
- Not an event registration platform yet (requested in implementation phase)
- Not a dedicated contact page yet (only `/work-with-us` lead form)

---

## Golden Rule Compliance

This document was produced **before any production code changes**, based on full inspection of:

- All 4 pages, 4 components, 1 layout, 1 global stylesheet
- `site.json`, `content.config.ts`, 4 project markdown files
- `astro.config.mjs`, `package.json`, `.gitlab-ci.yml`
- Build output analysis (`dist/`)
