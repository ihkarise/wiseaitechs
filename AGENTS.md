# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Single-service **Astro 5** static marketing site (`wiseaitechs-site`). Production domain: **`https://wiseaitechs.online`**. Site config in `src/data/site.json`; build-time URL via `SITE_URL` in `.env.example`.

### SEO components (`src/components/seo/`)

- `SeoHead.astro` — canonical, Open Graph, Twitter Cards
- `OrganizationSchema.astro`, `WebSiteSchema.astro`, `BreadcrumbSchema.astro`, `SoftwareApplicationSchema.astro`

### Build output includes

- `robots.txt`, `sitemap-index.xml`, `manifest.webmanifest`
- `public/_headers` (reference copy only: GitLab Pages ignores it, so the same values must be set as a Cloudflare response header rule)
- Responsive brand images in `public/assets/{logo-full,logo-mono,logo-icon}/`
- Self-hosted fonts in `public/fonts/poppins/`

### Regenerate assets

- `npm run generate:images` — AVIF/WebP variants from source PNGs
- `npm run generate:fonts` — download Poppins woff2 subsets

### Services

| Service | Command | URL |
|---------|---------|-----|
| Dev server (required) | `npm run dev` | http://localhost:4321 |
| Production preview (optional) | `npm run preview` | http://localhost:4321 |

### Common commands

See `README.md` and `package.json` scripts:

- `npm install` — install dependencies
- `npm run dev` — local development with hot reload
- `npm run build` — static output to `dist/`
- `npm run preview` — serve the production build locally

- `npm run check:links` — after a build, fails on dead internal links or page links without a final `/` (also runs on every pull request)

- `npm run test:forms` — checks the GitHub forms that add tools and posts

There is no lint script configured in this repo.

### Gotchas

- **Tools**: one `.md` in `src/content/tools/` plus a picture with the same name. The homepage, `/tools` and the tool pages build from it (`src/lib/tools.ts`). Never invent features or prices.
- **Forms**: `.github/ISSUE_TEMPLATE/add-*.yml` are read by `scripts/add-from-form.mjs`. A label changed in one must change in the other. They only run for the repository owner.
- **3D**: `src/desk/scene.js` loads after the page is idle, never on phones. Keep it that way.

- **Deploys**: edit on GitHub only. Pushing to `main` publishes the live site through GitLab (`.github/workflows/publish.yml`). Never force-push to GitLab.
- **Event dates**: always pass events through `resolveEvents()` in `src/lib/events.ts`, so finished sessions don't show as upcoming.
- **Lead form**: `/work-with-us` posts to an external Google Apps Script endpoint configured in `site.json`. Local dev works without it; the form falls back to WhatsApp.
- **Production URL**: Set `SITE_URL=https://wiseaitechs.online` at build time (default in `astro.config.mjs`).

### Key routes for smoke testing

- `/` — homepage with project showcase
- `/tools` and `/tools/wise-pharmacy` — all tools, and one tool page
- `/social` — latest YouTube live and videos, Instagram and Facebook
- `/work-with-us` — lead capture form
