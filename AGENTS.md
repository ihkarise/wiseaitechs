# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Single-service **Astro 5** static marketing site (`wiseaitechs-site`). No database, Docker, or backend API in this repo. Configuration lives in `src/data/site.json` (not environment variables).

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

There is no lint or test script configured in this repo.

### Gotchas

- **`node_modules/.bin` permissions**: If `npm run dev` or `npm run build` fails with `astro: Permission denied`, run `chmod +x node_modules/.bin/*`. This can happen when `node_modules` was populated from a non-Unix filesystem.
- **Lead form**: `/work-with-us` posts to an external Google Apps Script endpoint configured in `site.json`. Local dev works without it; the form falls back to WhatsApp.
- **No `.env` files**: All site config is in `src/data/site.json`.

### Key routes for smoke testing

- `/` — homepage with project showcase
- `/projects/wise-pharmacy` — sample project detail page
- `/work-with-us` — lead capture form
