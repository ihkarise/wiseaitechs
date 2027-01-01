# 13 — DNS Setup Guide

> **Audience:** Non-coder with access to domain registrar account.
> **Domain:** `wiseaitechs.online`
> **Goal:** Point domain to the hosted WiseAitechs website with HTTPS.

---

## What is DNS?

DNS (Domain Name System) is the phone book of the internet. When someone types `wiseaitechs.online`, DNS tells their browser which server hosts your website.

You manage DNS at the place where you **bought the domain** (registrar), such as:

- GoDaddy
- Namecheap
- Google Domains / Squarespace Domains
- Cloudflare Registrar
- Hostinger
- etc.

---

## Before You Start

Gather this information from your hosting provider:

| Hosting | What you need |
|---------|--------------|
| **GitLab Pages** | Pages IP address OR CNAME target (shown in GitLab → Pages → Domains) |
| **Cloudflare Pages** | Cloudflare nameservers (if using Cloudflare DNS) OR CNAME target |

---

## Option 1 — GitLab Pages DNS

### Step 1: Add domain in GitLab

1. Log in to GitLab
2. Open your project → **Deploy** → **Pages**
3. Click **New Domain**
4. Enter: `wiseaitechs.online`
5. GitLab shows required DNS records — **copy these exactly**

### Step 2: Configure DNS at registrar

Log in to your domain registrar → DNS Management → Add records:

#### For root domain (`wiseaitechs.online`)

| Type | Name/Host | Value | TTL |
|------|-----------|-------|-----|
| `A` | `@` | GitLab Pages IP (e.g. `35.185.44.232`) | 3600 |

> GitLab's IP may change — always use the IP shown in your GitLab dashboard.

#### For www (`www.wiseaitechs.online`)

| Type | Name/Host | Value | TTL |
|------|-----------|-------|-----|
| `CNAME` | `www` | `yourusername.gitlab.io` | 3600 |

### Step 3: Verify in GitLab

- Return to GitLab → Pages → Domains
- Status should change to **Verified** (may take up to 48 hours, usually 15–60 minutes)
- GitLab auto-provisions Let's Encrypt HTTPS certificate

### Step 4: Force www or non-www (recommended)

Pick one canonical URL:
- `https://wiseaitechs.online` (recommended — matches Astro config)
- Set up redirect from `www` → non-www in GitLab domain settings

---

## Option 2 — Cloudflare Pages DNS

### If domain is already on Cloudflare

1. Cloudflare Dashboard → **Workers & Pages** → your project
2. **Custom domains** → Add `wiseaitechs.online` and `www.wiseaitechs.online`
3. Cloudflare auto-creates DNS records — **done**

### If domain is at another registrar

#### Method A: Transfer DNS to Cloudflare (recommended)

1. Create free Cloudflare account
2. Add site `wiseaitechs.online`
3. Cloudflare scans existing records
4. Cloudflare gives you **two nameservers** (e.g. `ada.ns.cloudflare.com`)
5. At your registrar, replace nameservers with Cloudflare's
6. Wait for propagation (up to 24 hours)
7. Connect Cloudflare Pages project and add custom domain

#### Method B: CNAME only (keep registrar DNS)

| Type | Name/Host | Value | TTL |
|------|-----------|-------|-----|
| `CNAME` | `@` | `your-project.pages.dev` | 3600 |
| `CNAME` | `www` | `your-project.pages.dev` | 3600 |

> Note: Some registrars don't allow CNAME on root (`@`). Use Cloudflare DNS or an `A` record workaround.

---

## DNS Record Types Explained

| Type | Purpose | Example |
|------|---------|---------|
| `A` | Points domain to an IP address | `@` → `35.185.44.232` |
| `CNAME` | Points domain to another domain name | `www` → `pages.dev` |
| `TXT` | Verification / email (SPF, DKIM) | Google Search Console verify |
| `MX` | Email routing | Only if you use email on this domain |

**Do not add MX records** unless you set up email for `@wiseaitechs.online`.

---

## Propagation Timeline

| Time | What happens |
|------|-------------|
| 0–15 min | Some users see new site |
| 15–60 min | Most users see new site |
| Up to 48 hours | Full global propagation (rare to take this long) |

### Check propagation

Use these free tools:
- [dnschecker.org](https://dnschecker.org) — enter `wiseaitechs.online`
- [whatsmydns.net](https://whatsmydns.net)

---

## HTTPS Certificate

| Host | Certificate | Action needed |
|------|-------------|---------------|
| GitLab Pages | Let's Encrypt (auto) | Wait for DNS verification |
| Cloudflare Pages | Cloudflare (auto) | None |
| Manual host | Varies | May need Certbot or host panel |

**Do not** pay for SSL — free certificates are standard.

---

## Redirects (Important)

### If migrating from wiseaitechs.com

If the old domain `wiseaitechs.com` was live:

1. Keep `wiseaitechs.com` active
2. Set up **301 redirect** from `wiseaitechs.com` → `wiseaitechs.online`
3. This preserves Google search rankings

At Cloudflare: Page Rules or Redirect Rules.
At GitLab: May need a separate redirect project or registrar-level redirect.

### www → non-www

Ensure only one version is canonical:
```
www.wiseaitechs.online  →  301  →  https://wiseaitechs.online
```

---

## Staging Subdomain (Optional)

Test before switching production:

| Type | Name | Value |
|------|------|-------|
| `CNAME` | `staging` | your staging host target |

Visit `https://staging.wiseaitechs.online` to test.

---

## Google Search Console Verification

After DNS is live:

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: `https://wiseaitechs.online`
3. Verify via DNS TXT record:

| Type | Name | Value |
|------|------|-------|
| `TXT` | `@` | `google-site-verification=XXXXX` |

4. Submit sitemap: `https://wiseaitechs.online/sitemap-index.xml`

---

## Common DNS Mistakes

| Mistake | Symptom | Fix |
|---------|---------|-----|
| Wrong IP address | Site doesn't load or shows wrong site | Double-check IP from hosting dashboard |
| CNAME on root + A record conflict | Intermittent failures | Use only one method for root |
| Forgot `www` record | `www.wiseaitechs.online` doesn't work | Add CNAME for `www` |
| Old records still present | Some users see old site | Delete outdated A/CNAME records |
| TTL too high during migration | Slow switchover | Lower TTL to 300 before changes |
| HTTPS not ready yet | "Not secure" warning | Wait for certificate provisioning (up to 1 hour) |

---

## Quick Reference Card

```
Domain:     wiseaitechs.online
WWW:        www.wiseaitechs.online → redirect to non-www
HTTPS:      Automatic (Let's Encrypt / Cloudflare)
Sitemap:    https://wiseaitechs.online/sitemap-index.xml
Robots:     https://wiseaitechs.online/robots.txt
```

---

## Checklist

- [ ] Domain purchased and active
- [ ] Hosting platform chosen and site deployed
- [ ] DNS A or CNAME records added at registrar
- [ ] `www` subdomain configured with redirect
- [ ] DNS propagation verified (dnschecker.org)
- [ ] HTTPS working (padlock in browser)
- [ ] `https://wiseaitechs.online` loads homepage
- [ ] `https://wiseaitechs.online/projects/wise-pharmacy` loads
- [ ] Google Search Console verified
- [ ] Sitemap submitted
- [ ] Old domain redirected (if applicable)
