# 12 — Deployment Guide

> **Audience:** Site owner or non-coder with basic web hosting access.
> **Target URL:** `https://wiseaitechs.online`

---

## What Gets Deployed

This project builds a **static website** — plain HTML, CSS, and JavaScript files. No server to manage, no database.

```
npm run build  →  creates a "dist" folder  →  upload to hosting
```

The `dist/` folder contains everything visitors need.

---

## Before You Deploy (Checklist)

- [ ] Node.js LTS installed on your computer ([nodejs.org](https://nodejs.org))
- [ ] You have access to your domain registrar (where you bought `wiseaitechs.online`)
- [ ] You have a hosting account (GitLab, Cloudflare Pages, Netlify, or similar)
- [ ] `src/data/site.json` has correct WhatsApp number, social links, and form endpoint
- [ ] Site URL is set to `https://wiseaitechs.online` (see Phase 1 implementation)

---

## Option A — GitLab Pages (Current Setup)

This repository already has `.gitlab-ci.yml` configured.

### How it works

1. You push code to GitLab
2. GitLab automatically runs `npm install` and `npm run build`
3. The built site is published to GitLab Pages
4. You point your domain to GitLab Pages

### Steps

1. **Push your code** to GitLab (main branch)
2. **Wait for the pipeline** — go to GitLab → CI/CD → Pipelines. Wait for green ✓
3. **Find your Pages URL** — GitLab → Deploy → Pages. You'll see something like `https://yourname.gitlab.io/wiseaitechs-site`
4. **Add custom domain:**
   - GitLab → Deploy → Pages → New Domain
   - Enter: `wiseaitechs.online`
   - Also add: `www.wiseaitechs.online`
5. **Configure DNS** (see `13_DNS_SETUP_GUIDE.md`)
6. **Enable HTTPS** — GitLab provisions a free certificate automatically once DNS is correct

### Important note about GitLab CI

The CI script builds into `dist/` then renames it to `public/` because GitLab Pages requires that folder name. You don't need to do this manually — CI handles it.

---

## Option B — Cloudflare Pages (Recommended for Performance)

Cloudflare offers free hosting with a global CDN, which helps Lighthouse scores.

### Steps

1. Create a free account at [cloudflare.com](https://cloudflare.com)
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Connect your GitLab repository
4. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20 (or latest LTS)
5. Click **Save and Deploy**
6. Once deployed, go to **Custom domains** → Add `wiseaitechs.online`
7. Cloudflare will show DNS records to add (usually automatic if domain is on Cloudflare)

### Environment variables (Cloudflare)

In Pages → Settings → Environment variables:

| Variable | Value |
|----------|-------|
| `SITE_URL` | `https://wiseaitechs.online` |

---

## Option C — Manual Deploy (Any Static Host)

If you use cPanel, shared hosting, or any web server:

1. On your computer, open terminal in the project folder
2. Run:
   ```bash
   npm install
   npm run build
   ```
3. Upload **everything inside** the `dist/` folder to your web server's `public_html` or `www` folder
4. Ensure `index.html` is at the root of the web directory

---

## Build Commands Reference

| Command | What it does |
|---------|-------------|
| `npm install` | Download dependencies (first time + after updates) |
| `npm run dev` | Local preview at http://localhost:4321 |
| `npm run build` | Create production files in `dist/` |
| `npm run preview` | Test the production build locally |

---

## Updating the Live Site

### If using GitLab CI or Cloudflare Pages (automatic)

1. Edit files locally (or via GitLab web editor)
2. Change `src/data/site.json` for announcements, course dates, etc.
3. Commit and push to the main branch
4. Wait 2–5 minutes for automatic rebuild
5. Hard-refresh your browser (Ctrl+Shift+R) to see changes

### What you can edit without a developer

| File | What to change |
|------|---------------|
| `src/data/site.json` | Announcements, course dates, WhatsApp number, social links |
| `src/content/projects/*.md` | Project descriptions, features, updates |
| `public/assets/` | Logo images (keep same filenames) |
| `public/images/projects/` | Project screenshots |

---

## Custom Domain Setup Summary

| Step | Who | Action |
|------|-----|--------|
| 1 | You | Buy domain `wiseaitechs.online` |
| 2 | You | Choose hosting (GitLab Pages or Cloudflare) |
| 3 | You | Add domain in hosting dashboard |
| 4 | You | Update DNS records at registrar |
| 5 | Hosting | Issues HTTPS certificate (automatic) |
| 6 | You | Visit `https://wiseaitechs.online` and verify |

Full DNS details → `13_DNS_SETUP_GUIDE.md`

---

## HTTPS & Security

Once DNS is correct, your host provides free HTTPS. Additionally, the implementation adds:

- Content Security Policy headers
- HSTS (force HTTPS)
- Security headers (X-Frame-Options, etc.)

These are configured in hosting settings or `public/_headers` file.

**Note:** `public/_headers` is applied automatically on **Cloudflare Pages**. **GitLab Pages** does not read this file — configure equivalent headers in Cloudflare in front of GitLab, or accept headers only after migrating to Cloudflare Pages.

---

## Staging (Test Before Go-Live)

Recommended: deploy to a test subdomain first.

1. Add DNS record: `staging.wiseaitechs.online` → your host
2. Deploy the branch there
3. Test all pages (see `15_FINAL_QA_CHECKLIST.md`)
4. Then point the main domain

---

## Rollback

If a deploy breaks something:

### GitLab / Cloudflare
- Go to Deployments history
- Click **Rollback** to previous successful deploy

### Manual
- Keep a backup of the last working `dist/` folder
- Re-upload it via FTP

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Site shows blank page | Check browser console (F12). Usually a wrong base URL in config. |
| CSS/JS not loading | Ensure files uploaded to correct path; check `site` in `astro.config.mjs` |
| Form not submitting | Verify `leadEndpoint` in `site.json` is correct Apps Script URL |
| Old content showing | Hard refresh (Ctrl+Shift+R) or clear CDN cache |
| Build fails in CI | Check pipeline logs; usually `npm install` or permission issue |
| 404 on project pages | Ensure hosting serves `index.html` for directories (most do by default) |
| `astro: Permission denied` | Run `chmod +x node_modules/.bin/*` before build |

---

## Post-Launch Tasks

- [ ] Submit sitemap to [Google Search Console](https://search.google.com/search-console)
- [ ] Verify site in Google Search Console
- [ ] Test form submission on production URL
- [ ] Test WhatsApp links on mobile
- [ ] Run Lighthouse audit (see `14_LIGHTHOUSE_CHECKLIST.md`)
- [ ] Set up uptime monitoring (optional — UptimeRobot free tier)

---

## Getting Help

If stuck:

1. Check the pipeline/build logs for error messages
2. Run `npm run build` locally — if it fails locally, fix before deploying
3. Refer to `15_FINAL_QA_CHECKLIST.md` for systematic testing
4. Contact your developer with the exact error message and which step failed
