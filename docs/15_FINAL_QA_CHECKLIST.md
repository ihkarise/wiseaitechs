# 15 — Final QA Checklist

> **Purpose:** Gate production launch. Every item must pass before declaring the site production-ready.
> **URL:** `https://wiseaitechs.online`

---

## How to Use This Checklist

1. Complete all implementation phases (see `11_IMPLEMENTATION_PLAN.md`)
2. Deploy to staging subdomain first
3. Work through each section — mark ✓ only after verifying
4. Re-run after any fix
5. Sign off when all sections are complete

---

## 1. Build & Deploy

- [ ] `npm install` completes without errors
- [ ] `npm run build` completes without errors or warnings (except known chunk size if Three.js not yet split)
- [ ] `npm run preview` serves all pages correctly
- [ ] CI pipeline passes on main branch
- [ ] `dist/` contains all expected HTML files (7+ pages)
- [ ] No `localhost` URLs in built HTML
- [ ] Site URL in config is `https://wiseaitechs.online`

---

## 2. All Pages Load

| Page | Loads | Correct title | No console errors |
|------|-------|---------------|-------------------|
| `/` | [ ] | [ ] | [ ] |
| `/projects/wise-pharmacy` | [ ] | [ ] | [ ] |
| `/projects/whims` | [ ] | [ ] | [ ] |
| `/projects/wise-holoscan` | [ ] | [ ] | [ ] |
| `/projects/voice-lens` | [ ] | [ ] | [ ] |
| `/work-with-us` | [ ] | [ ] | [ ] |
| `/contact` | [ ] | [ ] | [ ] |
| `/events` | [ ] | [ ] | [ ] |
| `/404` (visit bad URL) | [ ] | [ ] | [ ] |

---

## 3. Navigation & Links

- [ ] Header logo returns to homepage
- [ ] All header nav links work (Tools, Sessions, Community, Work with us, About)
- [ ] Mobile hamburger menu opens and all links work
- [ ] Footer nav links work
- [ ] Footer social links go to real profiles (no `href="#"`)
- [ ] `#tools`, `#modules`, `#community`, `#about` scroll to correct sections
- [ ] Project cards navigate to correct project pages
- [ ] Project breadcrumb "← All projects" returns to `/#tools`
- [ ] No broken links (run link checker or manual click-through)
- [ ] External links open in new tab with `rel="noopener"`

---

## 4. Forms & Interactions

### Work With Us / Contact Forms
- [ ] Required field validation works (name, phone, requirement)
- [ ] Error message displays for invalid submission
- [ ] Successful submission shows thank you state
- [ ] Form posts to Google Apps Script (verify in spreadsheet)
- [ ] WhatsApp fallback works when endpoint unavailable
- [ ] WhatsApp sidebar button opens correct chat
- [ ] No user input reflected unsanitized in DOM

### Event Registration (if implemented)
- [ ] Event listing shows all events
- [ ] Event detail page loads
- [ ] Registration form validates
- [ ] Success page displays after registration
- [ ] Calendar placeholder present

### Project Gallery
- [ ] Screenshot click opens lightbox
- [ ] Lightbox closes via X button, backdrop click, Escape key
- [ ] Lightbox keyboard accessible

### Homepage Interactions
- [ ] Scroll reveals animate sections into view
- [ ] 3D robot renders on desktop (>1024px)
- [ ] Robot hidden on mobile and reduced-motion
- [ ] Robotic hand animation plays on card click (desktop)
- [ ] Announcement bar marquee scrolls (pauses on hover)

---

## 5. Content Accuracy

- [ ] Announcement bar shows current items from `site.json`
- [ ] Active module shows correct session date
- [ ] All 4 project cards display with correct names and teasers
- [ ] Project detail pages show features, gallery, updates
- [ ] GitHub links go to real repositories (not `#`)
- [ ] Community WhatsApp link opens correct group
- [ ] Copyright year and location correct in footer
- [ ] No placeholder/lorem ipsum text anywhere
- [ ] Spelling and grammar reviewed

---

## 6. Responsive Design

Test at these widths:

| Width | Device | Layout OK | No overflow | Nav works |
|-------|--------|-----------|-------------|-----------|
| 1920px | Desktop | [ ] | [ ] | [ ] |
| 1440px | Laptop | [ ] | [ ] | [ ] |
| 1024px | Tablet landscape | [ ] | [ ] | [ ] |
| 768px | Tablet portrait | [ ] | [ ] | [ ] |
| 430px | Mobile (iPhone) | [ ] | [ ] | [ ] |
| 375px | Mobile (small) | [ ] | [ ] | [ ] |
| 320px | Minimum | [ ] | [ ] | [ ] |

- [ ] No horizontal scrollbar at any width
- [ ] Text readable without zooming
- [ ] Buttons tappable (≥ 48px touch target)
- [ ] Images scale correctly
- [ ] Hero headline doesn't overflow

---

## 7. Performance

- [ ] Lighthouse Mobile Performance ≥ 95
- [ ] Lighthouse Desktop Performance ≥ 98
- [ ] LCP < 1.8s on mobile
- [ ] CLS < 0.02
- [ ] INP < 100ms
- [ ] Homepage total weight < 1MB
- [ ] Three.js not in critical path (lazy loaded)
- [ ] Fonts self-hosted and preloaded
- [ ] Images in modern formats (WebP/AVIF)

See `14_LIGHTHOUSE_CHECKLIST.md` for detailed audit.

---

## 8. Accessibility

- [ ] Lighthouse Accessibility: 100
- [ ] Skip link works (Tab → Enter jumps to main content)
- [ ] Full keyboard navigation without mouse
- [ ] Focus visible on all interactive elements
- [ ] Screen reader test completed (VoiceOver or NVDA)
- [ ] Single H1 per page verified
- [ ] `prefers-reduced-motion` disables animations
- [ ] Form errors announced to screen readers
- [ ] Color contrast passes automated check

See `08_ACCESSIBILITY_AUDIT.md` for detailed criteria.

---

## 9. SEO

- [ ] Lighthouse SEO: 100
- [ ] `/robots.txt` accessible and correct
- [ ] `/sitemap-index.xml` accessible and lists all pages
- [ ] Canonical URLs correct on every page
- [ ] Open Graph preview looks correct ([opengraph.xyz](https://www.opengraph.xyz))
- [ ] Structured data validates at [validator.schema.org](https://validator.schema.org)
- [ ] Google Search Console property verified
- [ ] Sitemap submitted to Search Console
- [ ] No duplicate title tags
- [ ] No missing meta descriptions

---

## 10. Security

- [ ] HTTPS active with valid certificate (padlock icon)
- [ ] No mixed content warnings
- [ ] Content Security Policy header present
- [ ] HSTS header present
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options or CSP frame-ancestors
- [ ] No secrets in client-side code or git history
- [ ] `npm audit` reviewed — no critical unpatched vulnerabilities
- [ ] Form inputs sanitized before submission

---

## 11. DNS & Domain

- [ ] `https://wiseaitechs.online` resolves correctly
- [ ] `www.wiseaitechs.online` redirects to non-www (or vice versa — pick one)
- [ ] HTTPS works on both root and www
- [ ] DNS propagation complete globally (dnschecker.org)
- [ ] Old domain redirects to new (if applicable)

See `13_DNS_SETUP_GUIDE.md`.

---

## 12. Cross-Browser Testing

| Browser | Homepage | Project page | Form | Notes |
|---------|----------|-------------|------|-------|
| Chrome (latest) | [ ] | [ ] | [ ] | |
| Firefox (latest) | [ ] | [ ] | [ ] | |
| Safari (latest) | [ ] | [ ] | [ ] | |
| Edge (latest) | [ ] | [ ] | [ ] | |
| Chrome Mobile | [ ] | [ ] | [ ] | |
| Safari iOS | [ ] | [ ] | [ ] | |

---

## 13. Brand & Experience Preservation

- [ ] Storytelling scroll flow intact (hero → statement → tools → modules → community → CTA)
- [ ] Color palette unchanged
- [ ] Poppins typography unchanged
- [ ] 3D robot mascot present on desktop
- [ ] Robotic hand card interaction preserved
- [ ] Announcement bar red marquee preserved
- [ ] Overall "product keynote" feel maintained
- [ ] No generic SaaS template appearance introduced

---

## 14. Documentation

- [ ] All 15 `/docs` files committed and accurate
- [ ] `README.md` updated with production instructions
- [ ] `AGENTS.md` updated with new routes and patterns
- [ ] `.env.example` present with documented variables
- [ ] Deployment guide validated by non-developer walkthrough

---

## Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Technical lead | | | |
| Site owner | | | |
| QA | | | |

---

## Post-Launch Monitoring (First 7 Days)

- [ ] Day 1: Verify form submissions received
- [ ] Day 1: Check Google Search Console for crawl errors
- [ ] Day 3: Review analytics (if configured) for 404s and bounce rate
- [ ] Day 7: Re-run Lighthouse on production URL
- [ ] Day 7: Check uptime (no downtime incidents)

---

## Emergency Contacts

| Issue | Action |
|-------|--------|
| Site down | Check hosting status page; rollback to previous deploy |
| Form broken | Verify Apps Script URL in `site.json`; test WhatsApp fallback |
| SSL expired | Re-trigger certificate in hosting dashboard |
| DNS issues | Verify records at registrar; check propagation |

**Rollback procedure:** See `12_DEPLOYMENT_GUIDE.md` → Rollback section.
