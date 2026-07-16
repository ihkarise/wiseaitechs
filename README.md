# WiseAitechs — website

A fast static site built with Astro. Tools and blog content are plain files,
so the Apps Script pipeline (Step 2) can publish to it automatically.

## Run it on your computer
1. Install Node.js (LTS) from nodejs.org — one time.
2. Open this folder in a terminal.
3. `npm install`   (one time — downloads Astro)
4. `npm run dev`   → open the link it prints (usually http://localhost:4321)
5. `npm run build` → makes the final site in the `dist/` folder for hosting.

## Where things live
- `src/data/site.json`  → THE one place to edit the announcement bar + next course.
                          Set "show": false to hide the bar.
- `src/content/projects/*.md` → one file per project/tool. Copy wise-pharmacy.md
                          to add another. Frontmatter fields map 1:1 to the page.
- `public/assets/`      → logos (logo-icon, logo-full, logo-mono).
- `public/images/projects/` → drop cover images + screenshots here, then point to
                          them from the project's .md ("cover" and gallery "src").
- `src/styles/global.css` → brand colours, fonts, shared styles.

## Adding a project by hand (until the automation is wired up)
1. Copy `src/content/projects/wise-pharmacy.md` to a new name, e.g. `token-maker.md`.
2. Edit the frontmatter (name, lead, features, gallery labels, updates).
3. Drop screenshots into `public/images/projects/` and reference them.
4. Save — the new project appears on the homepage and gets its own page.

Step 2 (Apps Script) will write these .md files and copy images automatically.
