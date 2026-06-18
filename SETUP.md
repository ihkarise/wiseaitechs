# Step 2 — Apps Script Publisher: setup

Goal: edit a row in a Google Sheet, hit **WiseAitechs ▸ Publish now**, and the
project appears on your live site a minute later. No code touched after setup.

## 1. Make the Sheet
1. Create a new Google Sheet.
2. Import `projects-template.csv` (File ▸ Import ▸ Upload ▸ *Replace current sheet*).
3. Rename the tab to **Projects**.
   The example "wise-pharmacy" row shows the exact format for every field.

### How the list columns are typed
Three columns hold lists. Use these two separators:
- `||`  separates one item from the next
- `::`  separates the fields inside an item

- **features** → `Title :: Detail || Title :: Detail`
- **gallery**  → `Label || Label || Label`  (images attach by order from Drive)
- **updates**  → `Date :: Title :: Note || Date :: Title :: Note`
- **tags**     → plain commas: `Clinic tool, Google Sheets, Free`

The **publish** column is the control switch:
- `Draft` → ignored
- `Publish` → published, then auto-set to `Published`
- `Republish` → re-publishes an edited row (and re-uploads its images)

## 2. Make a GitHub token
1. GitHub ▸ Settings ▸ Developer settings ▸ **Fine-grained tokens** ▸ Generate.
2. Repository access: only your site repo.
3. Permission: **Contents → Read and write**. Set an expiry you'll remember.
4. Copy the token (starts `github_pat_…`). You'll paste it in step 4.

## 3. (Optional) Drive folder for images
1. Make a folder, e.g. **WiseAitechs Media**. Open it; the URL ends in the folder ID.
2. Inside it, make one subfolder named exactly the project **slug** (e.g. `wise-pharmacy`).
3. Drop images in: a file whose name starts with `cover` becomes the cover banner;
   the rest become gallery screenshots, in filename order. Keep each under 1 MB.

## 4. Install the script
1. In the Sheet: **Extensions ▸ Apps Script**.
2. Delete the sample, paste all of `Code.gs`, Save.
3. **Project Settings ▸ Script properties ▸ Add** these:

   | Property | Value |
   |---|---|
   | GITHUB_TOKEN | your token from step 2 |
   | GITHUB_OWNER | your GitHub username/org |
   | GITHUB_REPO | the repo name |
   | GITHUB_BRANCH | main |
   | MEDIA_FOLDER_ID | folder ID from step 3 (or leave out) |
   | SHEET_PROJECTS | Projects |

4. Reload the Sheet. A **WiseAitechs** menu appears.
5. **WiseAitechs ▸ Check setup**, then **Test GitHub connection** (authorize when asked).

## 5. Publish
1. Set a row's **publish** cell to `Publish`.
2. **WiseAitechs ▸ Publish now**. A toast shows ✓ per project.
3. The commit lands in `src/content/projects/<slug>.md`; your host rebuilds the site.

## Notes
- Each file is its own commit. To bundle many files into one commit later, we can
  switch to GitHub's Trees API — a clean upgrade once volume grows.
- Blog posts reuse this exact mechanism; we add a "Blog" tab and a few lines when ready.
