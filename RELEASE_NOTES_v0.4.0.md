# Release Notes — v0.4.0

**Release date:** August 3, 2026
**Tag:** v0.4.0
**Merged into:** main (merge request !6, "Phase 4: Event system")

This release brings together the work completed across Phases 1 through 4 of the production upgrade project for the WiseAitechs site.

## Phase 1 — Foundation (SEO, sitemap, schema, security headers)

Set the production site URL, added robots.txt and an XML sitemap, and introduced canonical tags, Open Graph, and Twitter Card metadata across all pages. Added Organization, WebSite, BreadcrumbList, and SoftwareApplication JSON-LD structured data. Added a web app manifest and Cloudflare-style security headers, plus a unique noindex-ed 404 page. No visual, layout, or URL changes were made.

## Phase 2 — Performance (LCP images, self-hosted fonts, lazy 3D)

Optimized the hero and other key images into responsive AVIF/WebP variants with preload and fetchpriority hints, self-hosted the Poppins font instead of loading it from Google Fonts, and deferred the Three.js-powered robot animation to load lazily after the page goes idle. Production Lighthouse runs showed 100/100 performance and SEO on desktop, with strong mobile scores as well.

## Phase 3 — Accessibility and UX

Added a skip link, a proper main landmark, and visible focus styles site-wide. Rebuilt the mobile navigation as an accessible drawer, fixed heading hierarchy, added a labeled About section, improved ARIA on the lead form (alert/status/invalid states, autocomplete), made the image lightbox and gallery keyboard- and screen-reader-friendly, and cleaned up social links that previously pointed nowhere. Production Lighthouse accessibility reached 100/100.

## Phase 4 — Event system

Added a full events and webinars section: a content collection for sessions, an events listing page, individual event detail pages, an accessible registration form, and a registration success page. Each event links out to "Add to Google Calendar" and offers an .ics download, both built from a shared calendar utility that correctly converts session times to Asia/Kolkata (IST) and encodes them as UTC. Two QA blockers found during validation were fixed before merge: a low-contrast pill label on event cards was recolored to meet WCAG contrast requirements, and a calendar time miscalculation (a 30-minute error caused by a placeholder timezone offset) was corrected with a proper timezone-aware helper. Post-fix production Lighthouse confirmed /events/ accessibility at 100 (up from 96) and verified the calendar time fix directly.

## Deployment and verification

- Phase 4 merge request !6 was merged into `main` via a standard merge commit (39 commits + 1 merge commit), with the CI pipeline passing before and after merge.
- Tag `v0.4.0` was created on `main` at the merge commit.
- The GitLab Pages CI/CD pipeline for `main` ran automatically after the merge and completed successfully (pages build + deploy jobs both passed).
- Production smoke test performed on the live GitLab Pages site: homepage, events listing, and an event detail page all loaded correctly with no console errors, and the "Add to Google Calendar" link was confirmed to carry the correct UTC time and Asia/Kolkata timezone.

## Next steps

Phase 5 work has not yet started and will begin only after this release is confirmed stable.
