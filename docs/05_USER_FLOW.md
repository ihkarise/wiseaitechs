# 05 — User Flow

> **Status:** Phase 0 audit — documentation only.

---

## Primary Personas

### 1. Curious Doctor (Discovery)

- Heard about WiseAitechs from a colleague or WhatsApp
- Wants to understand what this is before joining a group
- **Goal:** Assess credibility and relevance in under 2 minutes

### 2. Builder Doctor (Exploration)

- Already interested in AI for clinic work
- Wants to see specific tools (WHIMS, pharmacy tracker, etc.)
- **Goal:** Understand a tool's problem/solution and find GitHub/docs

### 3. Clinic Owner (Conversion — Custom Build)

- Has a repetitive weekly task eating staff time
- **Goal:** Submit requirements for a custom tool

### 4. Learner (Education)

- Wants to join sessions / modules
- **Goal:** Get session link via WhatsApp community

---

## Flow 1: First Visit → Community Join

```mermaid
flowchart TD
    A[Landing on homepage] --> B[Read hero + statement]
    B --> C{Interested in tools?}
    C -->|Yes| D[Scroll to #tools]
    C -->|No| E[Scroll to #modules or #community]
    D --> F[Click project card]
    F --> G[Robotic hand animation]
    G --> H[Project detail page]
    H --> I{Ready to join?}
    I -->|Yes| J[Click Join community]
    I -->|Explore more| K[Back to #tools]
    E --> J
    J --> L[WhatsApp invite — external]
    K --> F
```

**Touchpoints:**
- Announcement bar CTAs (course, webinar, custom build)
- Hero "Join the community" button
- Module card "Join to get your link"
- Community section CTA
- Final CTA section
- Header "Join community" button
- Footer (no direct community CTA — only nav)

**Friction points:**
- Mobile: no in-page nav menu (only header CTA visible)
- `#about` link goes nowhere
- Multiple identical WhatsApp CTAs (intentional for conversion, but repetitive)

---

## Flow 2: Tool Discovery → Deep Dive

```mermaid
flowchart TD
    A[Homepage #tools] --> B[Scan 4 project cards]
    B --> C[Click card — ai-card]
    C --> D[Optional: robotic hand tap animation]
    D --> E[/projects/slug]
    E --> F[Read overview + features]
    F --> G{Want code?}
    G -->|Yes| H[View on GitHub]
    G -->|Screenshots| I[Click gallery shot]
    I --> J[Lightbox modal]
    J --> K[Escape or click to close]
    G -->|Help| L[Join community CTA band]
    H --> M[External GitHub — currently # placeholder]
```

**Current gaps:**
- `githubUrl` and `docsUrl` are `#` placeholders for all projects
- Gallery images use gradient placeholders (no `src` set in frontmatter)
- Cover images not uploaded to `public/images/projects/`

---

## Flow 3: Custom Tool Request (Work With Us)

```mermaid
flowchart TD
    A[Entry points] --> B[/work-with-us]
    A1[Homepage build band] --> B
    A2[Announcement bar] --> B
    A3[Header nav] --> B

    B --> C[Fill form]
    C --> D{Validation}
    D -->|Invalid| E[Show inline error]
    E --> C
    D -->|Valid| F{leadEndpoint set?}
    F -->|Yes| G[POST to Google Apps Script]
    G --> H{no-cors — always appears success}
    H --> I[Thank you state]
    F -->|No| J[Open WhatsApp with prefilled message]
    J --> I

    C --> K[Alternative: WhatsApp us sidebar]
    K --> L[External WhatsApp chat]
```

**Form fields required:** name, phone, requirement

**Success state:** Hides form + sidebar + header copy; shows thank you + optional WhatsApp voice note link

**Friction points:**
- `no-cors` fetch cannot verify server response — user may see success even on failure (catch handles network errors only)
- No email confirmation path
- No dedicated contact page with map/email

---

## Flow 4: Educational Module Interest

```mermaid
flowchart TD
    A[Homepage scroll] --> B[#modules section]
    B --> C[Read Module 01 completed]
    B --> D[Read Module 02 active]
    B --> E[Read Module 03 coming soon]
    D --> F[See next session date from site.json]
    F --> G[Click Join to get your link]
    G --> H[WhatsApp community]
```

**Data source:** `site.json → nextCourse` drives the active module date line.

---

## Flow 5: Returning Visitor / Direct Link

| Entry URL | Expected experience |
|-----------|---------------------|
| `/projects/wise-pharmacy` | Direct to project detail, breadcrumb back to tools |
| `/work-with-us` | Direct to lead form |
| `/nonexistent` | 404 page with home link |
| `/#tools` | Homepage scrolled to tools (browser-dependent) |

---

## Flow 6: 404 Recovery

```
Invalid URL → /404.html
  → "This page wandered off."
  → "Back to home" button → /
```

**Gap:** No search, no suggested links to popular projects

---

## Planned Flows (Implementation Phase)

### Events Flow

```
/events → browse event cards
  → /events/[slug] → read details
  → Register → /events/register?event=slug
  → Validate → submit
  → /events/success
  → (placeholder) Add to calendar
```

### Contact Flow

```
/contact → unified hub
  → Form submission OR WhatsApp OR email mailto
  → Google Maps embed placeholder
```

---

## Scroll Journey Map (Homepage — Keynote Sequence)

| Scroll depth | Section | Emotional beat |
|--------------|---------|----------------|
| 0% | Hero | **Hook** — "Doctors can build with AI" |
| ~10% | Statement | **Promise** — working tools, not prompts |
| ~25% | Tools | **Proof** — live systems |
| ~35% | Build band | **Personal offer** — custom for your clinic |
| ~50% | Modules | **Path** — structured learning |
| ~65% | Workflow | **How** — low-friction onboarding |
| ~80% | Community | **Belonging** — doctors invite doctors |
| ~95% | Final CTA | **Close** — multilingual, local credibility |

**Motion support:** `.reveal` stagger on scroll; 3D robot tracks scroll position (desktop); hero elements animate on load.

**Reduced motion:** Robot hidden, marquee static, reveals instant.

---

## Conversion Goals by Page

| Page | Primary conversion | Secondary |
|------|-------------------|-----------|
| `/` | Join WhatsApp community | Explore tools |
| `/projects/*` | Join community for setup help | GitHub star/clone |
| `/work-with-us` | Submit lead form | WhatsApp message |
| `/404` | Return to homepage | — |

---

## Analytics Gaps (Not Implemented)

No analytics script detected. Implementation should add privacy-respecting event tracking for:

- CTA clicks (community, work-with-us, GitHub)
- Form submissions (success/error)
- Project card clicks
- Scroll depth milestones
