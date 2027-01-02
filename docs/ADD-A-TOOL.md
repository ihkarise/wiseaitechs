# Add a tool to the website

You don't need code or an AI agent. It works on a phone too.

## The easy way: fill in a form

1. Open **[Add a tool](https://github.com/ihkarise/wiseaitechs/issues/new?template=add-tool.yml)** and sign in to GitHub. Save this link on your phone.
2. Write the name and one simple sentence.
3. Drag a picture into the Picture box. On a phone, tap the box and choose a photo.
4. Press **Create** (the green button).

In about 5 minutes the tool is on the live website, and you get a reply under the form. If something is wrong, the reply says what to fix, and the website stays as it was.

| I want to… | Do this |
|---|---|
| Change a tool | Send the form again with exactly the same name. Empty boxes stay as they were. |
| Change only the picture | Same name and idea, new picture. |
| Hide a tool | Same name, then choose "No, hide it". |
| Save it without showing it | Choose "No, hide it" the first time. |

**No picture?** The website shows the name on a light blue card until you add one.

**Good pictures:** wide, about 1200 × 900, one thing in the middle. Never a real patient, name or report.

## Add an Instagram or Facebook post

Open **[Add a post](https://github.com/ihkarise/wiseaitechs/issues/new?template=add-post.yml)**, paste the link, write one line and add the picture. It shows on the Social page, and the newest one shows at the top of the homepage.

**The cards on the Instagram and Facebook tiles** show until you add a post with a picture. To change them, replace `1`, `2` and `3` in [`src/assets/social`](https://github.com/ihkarise/wiseaitechs/tree/main/src/assets/social). Instagram pictures are upright (4:5), Facebook pictures are wide (4:3).

YouTube needs nothing. The site checks the channel four times a day, and again after the Thursday class.

## The other way: add two files

1. On GitHub, open the folder [`src/content/tools`](https://github.com/ihkarise/wiseaitechs/tree/main/src/content/tools).
2. Open `_template.md` and copy the text in it.
3. Choose **Add file → Create new file**. Name it after the tool, with small letters and dashes: `wise-token.md`. Paste, fill in, and press **Commit changes**.
4. Choose **Add file → Upload files** and add the picture with the **same name**: `wise-token.jpg`.

More pictures for the tool's own page: `wise-token-1.jpg`, `wise-token-2.jpg`.

To remove a tool, open its file and change `show: true` to `show: false`.
