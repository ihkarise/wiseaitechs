# 08 — Accessibility Audit

> **Status:** Phase 0 audit — documentation only.
> **Standard target:** WCAG 2.2 Level AA

---

## Summary

| Area | Status | Notes |
|------|--------|-------|
| Semantic HTML | 🟡 Partial | Good section/article usage; some gaps |
| Heading hierarchy | 🟢 Good | Single H1 per page |
| Keyboard navigation | 🔴 Gaps | Lightbox close, mobile nav, focus styles |
| Screen readers | 🟡 Partial | Decorative elements handled; marquee issues |
| Color contrast | 🟢 Likely pass | Navy on white, white on navy — verify pills |
| Forms | 🟢 Good | Labels associated, required indicated |
| Motion | 🟢 Good | `prefers-reduced-motion` respected |
| ARIA | 🟡 Minimal | Robot/hand use `aria-hidden` correctly |

**Estimated Lighthouse Accessibility:** 85–95 (not 100 until gaps fixed)

---

## Per-Page Findings

### Global (`BaseLayout`)

| Check | Status | Detail |
|-------|--------|--------|
| `lang` attribute | ✓ | `lang="en"` |
| Page title | ✓ | Unique per page via prop |
| Meta description | ✓ | Unique per page |
| Skip to content link | ✗ | Missing |
| Landmark regions | 🟡 | `<header>`, `<footer>`, `<nav>` present; `<main>` missing |
| Focus order | 🟡 | Logical but no skip link |

**Fix:** Wrap `<slot />` in `<main id="main-content">`. Add skip link as first focusable element.

### Header

| Check | Status | Detail |
|-------|--------|--------|
| `<nav>` element | ✓ | Present |
| `aria-label` on nav | ✗ | Missing — add `aria-label="Main navigation"` |
| Logo alt text | ✓ | "WiseAitechs mark" |
| Mobile menu | ✗ | Nav links hidden with no alternative |
| Keyboard access to all links | ✗ on mobile | Only logo + Join community visible |
| Focus visible | ✗ | No `:focus-visible` on nav links |

### Announcement Bar

| Check | Status | Detail |
|-------|--------|--------|
| Role | ✗ | No `role="region"` or `aria-label` |
| Marquee motion | ⚠ | Continuous animation may distract; reduced-motion handled |
| Screen reader duplication | ⚠ | Items duplicated in DOM for loop — SR may read twice |
| Pause control | ✗ | Hover pauses visually but no keyboard-accessible pause |

**Fix:** Add `aria-live="polite"` OFF (static on reduced motion); use `aria-hidden="true"` on duplicate marquee items; add pause button.

### Homepage

| Check | Status | Detail |
|-------|--------|--------|
| Single H1 | ✓ | "Doctors can build with AI." |
| Heading order | ✓ | H1 → H2 → H3 → H4 logical |
| Decorative robot | ✓ | `aria-hidden="true"` on wrap + hand |
| Statement logo | 🟡 | `alt=""` — correct if decorative; consider `role="presentation"` |
| Hero logo | ✓ | Descriptive alt text |
| CTA buttons as links | ✓ | `<a>` elements with clear text |
| External links | ✓ | `rel="noopener"` on WhatsApp links |
| Color-only status | 🟡 | Module pills use color + text (OK) |

### Project Cards

| Check | Status | Detail |
|-------|--------|--------|
| Link purpose | ✓ | Full card is `<a>` with project name visible |
| Focus indicator | ✗ | No visible focus on `.ai-card` |
| Click delay | ⚠ | 600ms animation before navigation — may confuse keyboard users if extended to keyboard (currently click-only) |

### Project Detail

| Check | Status | Detail |
|-------|--------|--------|
| `<article>` | ✓ | Semantic wrapper |
| Single H1 | ✓ | Project name |
| Breadcrumb | 🟡 | Link text clear; no `nav aria-label="Breadcrumb"` |
| Lightbox | 🔴 | Opens on click; close is `<span>` not `<button>` |
| Lightbox focus trap | ✗ | No focus trap; no `role="dialog"` |
| Escape to close | ✓ | Implemented |
| Gallery shots | 🟡 | Clickable `<div>` not keyboard accessible |

**Fix:** Use `<button>` for gallery shots and lightbox close; add `role="dialog" aria-modal="true" aria-label="Screenshot preview"`.

### Work With Us Form

| Check | Status | Detail |
|-------|--------|--------|
| Labels | ✓ | All inputs have `<label for="">` |
| Required fields | ✓ | Asterisk in label + HTML `required` |
| Error message | 🟡 | `#form-err` uses `hidden` attr; should use `role="alert"` |
| Autocomplete | ✓ | `name`, `tel`, `email` |
| Submit button | ✓ | `<button type="submit">` |
| Success state | 🟡 | Form hidden via `hidden` attr — announce to SR with `role="status"` |
| Color-only errors | ✓ | Text message provided |

### 404 Page

| Check | Status | Detail |
|-------|--------|--------|
| H1 | ✓ | "This page wandered off." |
| Inline styles | 🟡 | Works but inconsistent with design system |
| Recovery link | ✓ | "Back to home" |

### Footer

| Check | Status | Detail |
|-------|--------|--------|
| Social links `href="#"` | 🔴 | YouTube, LinkedIn, Google Business are dead links |
| Link purpose | ✓ | Clear text labels |
| `aria-label` on social group | ✗ | Optional improvement |

---

## Color Contrast Checks (Manual Estimate)

| Combination | Ratio est. | WCAG AA |
|-------------|-----------|---------|
| `--deep-navy` on `--white` | ~16:1 | ✓ |
| `--slate-gray` on `--white` | ~7:1 | ✓ |
| White on `--wise-blue` | ~8:1 | ✓ |
| White on `--wise-red` (announcement) | ~5.5:1 | ✓ large text; verify small CTA pill |
| `--ai-glow` pill text on `#DBEAFE` bg | ~4.5:1 | Verify — may be borderline for small text |
| `#CBD5E1` on `--deep-navy` | ~8:1 | ✓ |

**Action:** Run automated contrast check in implementation (axe or Lighthouse).

---

## Keyboard Navigation Test Plan

| Action | Expected | Current |
|--------|----------|---------|
| Tab through header links | All links focusable | Mobile: links not in DOM flow (hidden) |
| Tab to project cards | Focus visible, Enter navigates | No focus ring |
| Tab through form | All fields + submit | ✓ |
| Open lightbox via keyboard | Not possible | ✗ |
| Close lightbox with Escape | Works when open | ✓ (mouse only open) |
| Skip to main content | Jump past header | ✗ |

---

## Screen Reader Test Plan

Test with NVDA/VoiceOver on:

1. Homepage scroll sections — headings announced in order
2. Announcement bar — not overly verbose
3. Form submission success — state change announced
4. Project page gallery — actionable elements identified
5. 404 page — clear recovery path

---

## ARIA Recommendations (Implementation)

```html
<!-- Skip link -->
<a href="#main-content" class="skip-link">Skip to main content</a>

<!-- Main landmark -->
<main id="main-content">...</main>

<!-- Nav -->
<nav aria-label="Main navigation">...</nav>

<!-- Announcement -->
<div class="announce" role="region" aria-label="Announcements">...</div>

<!-- Lightbox -->
<div class="lb" role="dialog" aria-modal="true" aria-label="Image preview" hidden>...</div>

<!-- Form error -->
<p id="form-err" role="alert" hidden>...</p>

<!-- Success -->
<div id="thanks" role="status" aria-live="polite">...</div>
```

---

## WCAG 2.2 AA Priority Fixes

### P0

1. Add skip link + `<main>` landmark
2. Mobile navigation (accessible menu button + drawer)
3. Lightbox: button elements, dialog semantics, focus trap
4. Gallery: keyboard-activatable buttons
5. Visible `:focus-visible` on all interactive elements
6. Fix dead `href="#"` social links (remove or update)

### P1

7. Form error/success ARIA live regions
8. Announcement bar SR duplication fix
9. Breadcrumb `nav` with `aria-label`
10. Add `#about` section (fixes broken nav target)

### P2

11. Pause button for marquee
12. `aria-current="page"` on active nav item (if applicable)

---

## Preservation Note

Accessibility improvements must **not remove** the 3D robot or scroll animations — only ensure they are decorative (`aria-hidden`), skippable, and disabled under `prefers-reduced-motion` (already done).
