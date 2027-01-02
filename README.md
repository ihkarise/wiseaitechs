# WiseAitechs — website

A fast static site built with Astro. Tools and blog content are plain files,
so the Apps Script pipeline (Step 2) can publish to it automatically.

## Run it on your computer
1. Install Node.js (LTS) from nodejs.org — one time.
2. Open this folder in a terminal.
3. `npm install`   (one time — downloads Astro)
4. `npm run dev`   → open the link it prints (usually http://localhost:4321)
5. `npm run build` → makes the final site in the `dist/` folder for hosting.

## How the site goes live
GitHub is where the site is edited. GitLab only hosts it.

1. A change lands on `main` in GitHub.
2. `.github/workflows/publish.yml` builds the site, then sends the commits to GitLab.
3. GitLab Pages publishes them to wiseaitechs.online.

**One-time setup:** in the GitLab project, create an access token with the
`write_repository` scope and the Maintainer role. In GitHub, go to Settings >
Secrets and variables > Actions, and save it as `GITLAB_TOKEN`.

**Don't edit files on GitLab.** The next update from GitHub would be refused, so
that it never overwrites your GitLab change. If it happens, merge GitLab's `main`
into GitHub's `main` and push again.

## Where things live
- `src/data/site.json`  → THE one place to edit the announcement bar + next course.
                          Set "show": false to hide the bar.

## Change the Thursday live webinar yourself
Edit `src/data/site.json`. You do not need to touch the page layout.

1. **Top banner** — `announcements.items`. The first item is the red scrolling bar on every page. Change `text` for the wording, `cta` for the button, and `link` for where the button goes. Set `announcements.show` to `false` to hide the whole bar.
2. **Homepage live block and hero button** — `nextCourse`. Change `name`, `summary`, `when`, and `where`. `when` is the schedule line (now `Every Thursday, 2:00–3:00 PM IST`). `cta` and `link` are the YouTube button. `detailsLink` is the “Session details” button. Set `nextCourse.show` to `false` to hide that block and the hero YouTube button.
3. **YouTube icon in the footer** — `brand.social.youtube`. Paste a full `https://` link. An empty string hides it as “coming soon”.
4. **Events page card** — `src/content/events/thursday-live-webinar.md`. The top block between `---` lines is the date, time, and short description. `recurring: "weekly"` makes it show “Every Thursday”, so you never need to change `date`. To stop the weekly session, set `status` to `past`. The time line is `2:00–3:00 PM IST`.

Other events move to “Past sessions” by themselves the first time the site is published after they end.

Save the file on GitHub's `main` branch to publish it. Hard-refresh the browser (Ctrl+Shift+R) after the new version is up.
- `src/content/tools/`   → one file and one picture per tool. See [docs/ADD-A-TOOL.md](docs/ADD-A-TOOL.md).
- `src/content/social/`  → Instagram and Facebook posts added by hand.
- `src/data/youtube/`    → latest live and videos. Updates itself, don't edit.
- `public/assets/`      → logos (logo-icon, logo-full, logo-mono).
- `src/styles/tokens.css` → colours, type sizes and spacing (the design system).
- `src/styles/global.css` → brand colours, fonts, shared styles.

## Adding a tool or a post
No code needed. Fill in a form, or add a file by hand: [docs/ADD-A-TOOL.md](docs/ADD-A-TOOL.md).

## The 3D desk
`src/desk/scene.js` draws it from simple shapes. Phones and slow computers see still pictures in
`public/assets/desk/`. After changing the scene, run `npm run generate:desk`.
