# 06 — Design System Audit

> **Status:** Phase 0 audit — documentation only.

---

## Design Philosophy

The WiseAitechs site follows a **premium medical-tech keynote** aesthetic:

- Generous whitespace and large typography
- Navy/blue trust palette with red urgency accents
- Rounded cards (24–28px radius) with soft shadows
- Scroll-driven storytelling with staggered reveals
- Playful tech personality via 3D robot + robotic hand (desktop only)

**Preserve this identity.** Improvements should optimize delivery, not replace the look.

---

## Color Tokens

Defined in `src/styles/global.css`:

| Token | Hex | Usage |
|-------|-----|-------|
| `--wise-blue` | `#243E8F` | Primary brand, buttons, headings accent |
| `--wise-blue-dark` | `#1D3273` | Button hover |
| `--wise-red` | `#D61F4B` | Announcement bar, required field asterisk, tag accent |
| `--deep-navy` | `#101828` | Body text, statement/final CTA backgrounds |
| `--slate-gray` | `#475467` | Secondary text, captions |
| `--light-gray` | `#EAECF0` | Borders, dividers |
| `--border-gray` | `#D0D5DD` | Input borders, card borders |
| `--soft-bg` | `#F8FAFC` | Page sections, input backgrounds |
| `--ai-glow` | `#3B82F6` | Gradient accent, focus rings, glow buttons |
| `--green` | `#16A34A` | Success states, checkmarks, completed pills |
| `--white` | `#FFFFFF` | Cards, button text on dark |

**Additional colors (inline, not tokenized):**
- `#CBD5E1` — muted text on dark backgrounds
- `#26303f` — body prose on project pages
- `#EEF3FF` — hero radial gradient tint
- `#ef6b86` — red cover gradient end

**Recommendation:** Tokenize inline hex values during implementation for consistency.

---

## Typography

| Property | Value |
|----------|-------|
| Font family | `'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |
| Loading | Google Fonts CDN (weights 400–800) |
| Smoothing | `-webkit-font-smoothing: antialiased` |

### Type Scale (observed)

| Element | Size | Weight | Letter-spacing |
|---------|------|--------|----------------|
| Hero H1 | 58px → 38px mobile | 800 | -0.015em |
| Section H2 | 38px → 28px mobile | 700 | -0.01em |
| Statement text | 30px → 22px mobile | 600 | — |
| Project H1 | 44px → 32px mobile | 800 | -0.02em |
| Body / sub | 15–19px | 400–500 | — |
| Caption | 12px | 600 | 0.07em uppercase |
| Button | 16px | 600–700 | — |
| Pill badge | 12px | 600 | — |

**Issues:**
- External Google Fonts adds render-blocking request + privacy consideration
- No `font-display: swap` on self-hosted fonts (currently CDN handles via `display=swap` param)
- Hero lockup is an `<img>` not text — good for brand consistency, bad for LCP if unoptimized

---

## Spacing System

No formal spacing scale — values are hand-tuned:

| Pattern | Value |
|---------|-------|
| Section padding | 96px → 64px mobile |
| `.wrap` max-width | 1200px, padding 40px → 24px |
| Card padding | 26–32px |
| Grid gap | 28px |
| Button padding | 14px 32px |
| Nav padding | 16px 40px |

**Recommendation:** Introduce `--space-*` tokens (4px base) without changing visual output.

---

## Border Radius

| Element | Radius |
|---------|--------|
| Cards | 24–28px |
| Buttons / pills | 999px (full round) |
| Inputs | 12px |
| Project logo box | 14px |
| Gallery shots | 14px |
| CTA bands | 28px |

---

## Shadow System

| Context | Shadow |
|---------|--------|
| Cards default | `0 10px 30px rgba(16,24,40,0.06)` |
| Cards hover | `0 20px 48px rgba(16,24,40,0.12)` |
| Featured module | `0 18px 44px rgba(59,130,246,0.16)` |
| Glow button | `0 8px 30px rgba(59,130,246,0.25)` |
| Header scrolled | `0 4px 24px rgba(16,24,40,0.05)` |
| Lightbox | `0 30px 80px rgba(0,0,0,.5)` |

---

## Button Variants

| Class | Background | Text | Hover |
|-------|------------|------|-------|
| `.btn-primary` | `--wise-blue` | white | darker blue + lift |
| `.btn-secondary` | white + border | `--wise-blue` | soft bg + lift |
| `.btn-glow` | blue gradient | white | stronger shadow + lift |
| `.btn-sm` | `--wise-blue` | white | darker + lift |

**Accessibility gap:** No explicit `:focus-visible` outline on buttons (only on form inputs).

---

## Motion System

### Easing

```css
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
```

### Animation Types

| Animation | Trigger | Properties animated |
|-----------|---------|---------------------|
| `heroIn` | Page load | opacity, translateY |
| `.reveal` | Scroll into view | opacity, translateY |
| Marquee | Continuous | transform translateX |
| Card hover | Mouse | transform, box-shadow |
| `livepulse` | Continuous (module dot) | box-shadow |
| Three.js robot | rAF loop | rotation, position, emissive |
| Robotic hand | Card click | left, top, transform, opacity |
| Card ripple | Card click | transform, opacity |

### Reduced Motion (`prefers-reduced-motion: reduce`)

- All animations/transitions disabled globally (`* { animation: none !important }`)
- `.reveal` shown immediately
- Marquee static, first item only
- Robot and hand hidden

**Good:** Respects user preference.  
**Improve:** Consider allowing essential transitions (focus) while disabling decorative motion.

---

## Component Patterns

### Project Card (`ai-card`)

- 16:9 gradient cover with project name overlay
- Two-row problem/solution teaser
- "View project →" footer with arrow slide

### Module Card

- Status pill (done / active / soon)
- Featured variant: blue border + glow shadow
- Active card: pulsing dot + session date + CTA

### Build Band / CTA Band

- Navy background, rounded container
- Flex layout: text left, CTA right
- Stacks on mobile

### Workflow Steps

- Numbered circles connected by horizontal line (desktop)
- Line hidden on mobile, vertical stack

---

## Responsive Breakpoints

| Breakpoint | Changes |
|------------|---------|
| ≤1024px | 3D robot hidden |
| ≤860px | Nav links hidden, single-column grids, smaller type |
| ≤820px | Work-with-us form stacks |
| ≤720px | Project features 1-col, gallery 2-col |
| ≤430px | Brand name hidden in nav (icon only) |

**Critical gap:** No mobile navigation drawer — users on phone cannot reach Tools/Sessions/About links except via scroll.

---

## Brand Assets

| File | Dimensions (CSS) | Format | Optimization needed |
|------|------------------|--------|---------------------|
| `logo-full.png` | height: 154px → 120px | PNG 228KB | → WebP/AVIF + srcset |
| `logo-icon.png` | height: 34px | PNG 116KB | → smaller PNG or SVG |
| `logo-mono.png` | height: 46px | PNG 600KB | → major compression needed |

---

## Design System Gaps

| Gap | Priority | Action |
|-----|----------|--------|
| No focus-visible styles on buttons/links | High | Add consistent focus ring |
| Inline colors not tokenized | Low | Refactor to CSS variables |
| No dark mode | N/A | Not requested — skip |
| No design tokens file separate from CSS | Low | Optional `tokens.css` |
| Mobile nav missing | High | Add accessible drawer |
| `#about` section missing | Medium | Add section matching brand voice |

---

## Preservation Checklist

When implementing changes, **do not alter:**

- [ ] Color palette values
- [ ] Poppins typography family
- [ ] Hero headline and storytelling copy
- [ ] 3D robot presence (optimize loading, don't remove)
- [ ] Robotic hand card interaction
- [ ] Scroll reveal choreography
- [ ] Card rounded aesthetic and shadow language
- [ ] Announcement bar red marquee
- [ ] Navy statement + final CTA sections
