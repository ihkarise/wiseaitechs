# WiseAitechs Wrapped 2026: build plan for Cursor

Build a "year wrapped" section on wiseaitechs.online. Visitors see the community's year, find a member by name, and tap a card to play a full-screen, auto-advancing story about that member. No video files: it is HTML, CSS and a little JavaScript.

**Launch: Thursday 31 December 2026, during the 2:00 PM IST live.**

## 1. Rules for Cursor

1. Read the repo first: Astro version, layouts, styles, header, deploy setup. Tell Jasmine what you found before writing code.
2. Add new files. In existing files, change only what section 4 lists. No redesign and no refactoring.
3. Add no npm packages. Use plain Astro, CSS and browser JavaScript.
4. `docs/wrapped-reference.html` is a working demo of the look and the story player. Port it, but do not copy its sample people or its "Cohort 1" wording. If it differs from this plan, this plan wins.
5. Never invent members, numbers, quotes or results. If data is missing, hide that slide.
6. Never commit WhatsApp exports, phone numbers or raw form responses.
7. Work in a branch, one phase at a time (section 10). Stop after each phase for Jasmine to check. Do not deploy without her yes.

## 2. Where the content comes from

The full WhatsApp export of the discussion group runs from 22 April to 17 December 2026. It has 112 messages: 89 from the host account and 23 from 8 other members. That is enough for a real community story, but not for a story about every member.

So there are three sources:

- **Community story:** facts from the group and the website (section 5).
- **Member stories:** a one-minute Google Form that each member fills in. This also gives us their permission.
- **Group moments:** for the few members who posted, Jasmine can add one line about what they did. It appears as an extra slide in their story, only after they give permission in the form.

Being quiet in the group must never look like a failure. No rankings, no message counts, no "top member".

## 3. Google Form (Jasmine creates this)

Title: **Claim your WiseAitechs Wrapped 2026**

Intro: *One minute. We turn your answers into your own story page on wiseaitechs.online. Please do not write any patient details.*

Use these exact question titles, because the script reads them.

| Question title | Type | Required | Options or help text |
|---|---|---|---|
| Name to show | Short answer | Yes | As you want it on the page, e.g. Dr. Anjali |
| Place | Short answer | No | Town or college |
| Main AI skill | Multiple choice | Yes | AI images / AI video / Video editing / Presentations / Carousels and social posts / Everyday AI assistant / Building small tools / Just getting started |
| Lives joined | Checkboxes | Yes | AI poster making / AI image generation / PowerPoint with AI / AI carousels / AI video editors / None yet |
| Made 1 | Short answer | No | One thing you made with AI this year. Limit 60 characters |
| Made 2 | Short answer | No | Limit 60 characters |
| Made 3 | Short answer | No | Limit 60 characters |
| Goal for 2027 | Short answer | No | Limit 80 characters |
| Permission | Multiple choice | Yes | Yes, show my page publicly / No, do not show me |

In the linked response Sheet, add three columns at the end:

- **Approved:** Jasmine types `yes` after reading the row.
- **Slug:** normally empty. Fill it only if two people have the same name, e.g. `dr-anjali-kochi`.
- **Moment:** optional. One line about something this member did in the group, up to 90 characters, e.g. "You made a poster right after the first session." Describe it; do not paste their message.

A page is made only when Permission starts with "Yes" **and** Approved is `yes`.

## 4. Files

```
docs/wrapped-reference.html                 the demo file
private/                                    gitignored, holds the CSV
scripts/build-wrapped.mjs                   section 11
src/data/wrapped/members.json               made by the script
src/data/wrapped/community.json             section 5
src/layouts/StoryLayout.astro               bare full-screen page, no header or footer
src/components/wrapped/MemberCard.astro
src/components/wrapped/StoryPlayer.astro    shared by both kinds of story
src/scripts/story-player.js
src/pages/wrapped/index.astro               the wall
src/pages/wrapped/community.astro           the community story
src/pages/wrapped/[slug].astro              one story per member
```

Changes to existing files:

- `.gitignore`: add `private/` and `*.zip`. Do this first.
- Homepage: one strip, "Our 2026, wrapped", with a button to `/wrapped`. Add it only in the launch phase.
- Header: no change. The menu is already full.

If the repo already uses different folders, follow the repo. If `src/data/wrapped/members.json` does not exist yet, create it as `[]`.

## 5. Community data

Create `src/data/wrapped/community.json`:

```json
{
  "year": 2026,
  "groupUrl": "https://chat.whatsapp.com/IkhM3MAVUb6GbjlxsUMVy4",
  "youtubeUrl": "https://www.youtube.com/@WiseAitechForMedicos",
  "formUrl": "",
  "memberCount": null,
  "timeline": [
    { "date": "24 Apr", "title": "AI poster making", "confirmed": true },
    { "date": "12 May", "title": "TITLE NEEDED", "confirmed": false },
    { "date": "15 May", "title": "AI image generation", "confirmed": true },
    { "date": "8 Aug", "title": "Practical LLM productivity", "confirmed": false },
    { "date": "22 Aug", "title": "Clinic Systems webinar", "confirmed": false },
    { "date": "29 Oct", "title": "PowerPoint with AI", "confirmed": true },
    { "date": "10 Dec", "title": "AI carousels", "confirmed": true },
    { "date": "17 Dec", "title": "AI video editors", "confirmed": true }
  ],
  "groupStarted": "22 April",
  "firstPosters": 3,
  "polls": { "count": 4, "votes": 26 },
  "askedAndHappened": {
    "asked": "14 May: a member asked for our sessions on YouTube",
    "happened": "29 October: we went live on YouTube"
  },
  "tools": ["Wise Pharmacy", "WHIMS", "Wise HoloScan", "Voice Lens"]
}
```

Show only entries with `"confirmed": true`. Count the sessions from the visible entries, never type that total by hand. The poll and poster numbers come from the WhatsApp export and are fixed. If `memberCount` is `null`, hide it.

Where the group facts come from:

- **Group started:** the first entry is 22 April 2026.
- **First posters:** on 24 April the host thanked 3 members by name for completing the task.
- **Polls:** 12 May (2 votes), 10 June (8), 12 June (13), 9 December (3). Say "votes", not "people", because one person may have voted in several polls.
- **Asked and happened:** the request is dated 14 May. The first YouTube live link in the group is dated 29 October.

Do not show a month-by-month activity chart. The group had no messages between 15 June and 1 October, so the chart would highlight the gap.

**Jasmine must check:**

- [ ] The group shows a session on 12 May. What was its topic? Add the title, set `confirmed` to `true`, and add it to the form options.
- [ ] Is "AI poster making" the right name for the 24 April session?
- [ ] The website lists AI image generation on 15 May at 7 PM, but the group asked for feedback on "today's session" at 5 PM that day. Is the date right?
- [ ] Did the 8 August and 22 August sessions happen? The website still lists both as "Upcoming", and the group does not mention either. If yes, set `confirmed` to `true`.
- [ ] Were there other Thursday lives? The group shows live links for 29 October, 10 December and 17 December only. Add any missing ones here and to the form's "Lives joined" options.
- [ ] Add the group's member count and the form link.

## 6. The wall: `/wrapped`

Top to bottom:

1. Navy hero. Heading: "WiseAitechs, wrapped". Text: "One year of doctors learning to build with AI." Buttons: "Play our year" (community story) and "Find your page" (moves to search).
2. The heartbeat line from the demo, drawn once on load.
3. Timeline of confirmed sessions, in date order.
4. Name search. It filters cards as you type and ignores capitals and "Dr.". Empty result: "No page with that name yet." plus the form link.
5. Member cards in A to Z order: name, title, place. Each card is a real `<a href="/wrapped/slug">`.
6. "Not here yet?" with a button to the form. Hide it if `formUrl` is empty.
7. Buttons to join the WhatsApp group and watch on YouTube.
8. Small print: "Made from what members told us, with their permission. Want your page changed or removed? Message us on WhatsApp."

With 0 members, replace the card area with "Member pages are coming" and the form button. With 1 to 5 members, it must still look complete.

## 7. The stories

### Member story: `/wrapped/[slug]`

| # | Colour | Content | Hide when |
|---|---|---|---|
| 1 | Navy | "{name}, this was your year with AI" | never |
| 2 | Red | Big count-up: "You joined {n} live sessions", then their names | no lives |
| 3 | Yellow | "Your strongest skill" + skill | "Just getting started" |
| 4 | Cream | "What you made" + up to 3 lines | nothing made |
| 5 | Yellow | "Your moment in the group" + the Moment line | no moment |
| 6 | Navy | "Your 2026 title" + title + reason | never |
| 7 | Sky | "Next, in 2027" + goal | no goal |
| 8 | Red | Share card: name, title, place, skill, "WiseAitechs Wrapped 2026". Buttons: Share, Save image, Copy link | never |
| 9 | Navy | "Doctors invite doctors" + See everyone, Join the community | never |

Use "1 live session" when the count is one.

### Community story: `/wrapped/community`

1. "WiseAitechs, this was our 2026"
2. "It started on 22 April" + "One group. One question: can doctors build with AI?"
3. "After the first session, 3 doctors made their own posters"
4. Count-up of confirmed sessions, then their names and dates
5. "You asked. It happened." + the two `askedAndHappened` lines, the second appearing after the first
6. "You had a say" + "26 votes in 4 polls"
7. "Tools that came out of a real clinic" + the tools list
8. "{memberCount} medicos in the room" (hide if null)
9. "The builders": the number of member pages, with a button to the wall (hide if 0)
10. "See you in 2027" + Join the community, Watch on YouTube

## 8. Story player behaviour

Both stories use one component that receives a list of slides.

- Full screen on phones. On a computer, a centred 9:16 frame on dark navy.
- One progress bar per visible slide. The current bar fills in 6 seconds using CSS.
- **The bar is the timer.** Listen for `animationend` on the bar to move on. Do not add a separate `setTimeout`, or the two will drift apart.
- Tap the right two-thirds for next and the left third for back. Arrow keys also work.
- Press and hold pauses. Releasing a hold must not change the slide. Also pause when the browser tab is hidden.
- The last slide stays. It does not loop.
- Close button and Esc go to `/wrapped`.
- Buttons and links inside slides sit above the tap areas and do not change the slide.
- Text rises in, titles land with a small bounce, numbers count up for about 1 second.
- With `prefers-reduced-motion`: no animation and no auto-advance. Taps and keys still work.
- Without JavaScript, all slides appear as a normal scrolling page. Render every slide in the HTML and let the script turn it into a player.
- If the site uses Astro's `ClientRouter` or `ViewTransitions`, start the player on `astro:page-load` and remove old listeners when leaving.

**Share buttons**

- *Share:* `navigator.share` with title and link. If the browser lacks it, hide the button.
- *Save image:* draw a 1080 × 1920 card on a `<canvas>` after `document.fonts.ready`, then download it as PNG. Shrink long names to fit.
- *Copy link:* change the label to "Link copied" for 2 seconds.

## 9. Look, privacy and search engines

**Look.** Use the site's existing colours, fonts and logo file where they exist. Otherwise: navy `#0B2C4D`, cream `#F4F1EC`, red `#D81E46`, yellow `#FFC107`, sky `#BFE0FF`, font Poppins. Yellow is for main buttons and slide 3. On yellow, sky and cream use navy text; on navy and red use white.

This idea was inspired by another community's Wrapped page. Do not copy their artwork, wording, titles or theme.

**Privacy**

- Everything in `members.json` is public. It holds only what the member agreed to show.
- No photos in this version. No phone numbers, emails or patient details.
- Do not quote group messages or name anyone from the group who has not given permission in the form.
- No pages for people who have left the group, unless they fill in the form.
- To remove a member, clear Approved in the Sheet, run the script again and deploy.

**Search engines and link previews**

- Member pages: `<meta name="robots" content="noindex">`, and leave them out of the sitemap. Do not block them in `robots.txt`, because then search engines cannot see the noindex.
- `/wrapped` may be indexed.
- Every page has its own title and description, e.g. "Dr. Anjali is The Director | WiseAitechs Wrapped 2026".
- One shared 1200 × 630 preview image for all pages, with an absolute URL, so links look good in WhatsApp.

## 10. Phases and dates

| Date | Jasmine | Cursor |
|---|---|---|
| Wed 23 Dec | Create the form, post it in the group | Phase 1: `.gitignore`, data files, script |
| Thu 24 Dec | Announce the form in the live | Phase 2: story player and community story |
| Fri 25 to Sun 27 Dec | Send reminders, check section 5 | Phase 3: wall, search, member pages |
| Mon 28 Dec | Close the form, approve rows, add Moments, export CSV | Run the script with real data |
| Tue 29 Dec | Check every page on a phone | Phase 4: sharing, previews, fixes |
| Wed 30 Dec | Give the final yes | Homepage strip, deploy |
| **Thu 31 Dec** | **Reveal in the 2 PM live, post links in the group** | |

During development, use three clearly fake members ("Sample One") in a separate file, `members.sample.json`. Load it only in dev mode when `members.json` is empty. It must never reach the live site.

### Done when

- [ ] The production build passes with 0, 1 and 30 members
- [ ] No sample member, phone number or email appears in the build output
- [ ] Every slide fits at 360 × 640 with nothing cut off, including a 30-character name and 60-character "made" lines
- [ ] Auto-advance, tap, hold, keyboard, close and the browser Back button all work
- [ ] Tested on Android Chrome and iPhone Safari
- [ ] Save image works on a real phone
- [ ] A member link shows a preview in WhatsApp
- [ ] The rest of the website looks unchanged

### Message for the group

> Our 2026 is getting wrapped! 🎁
> Every member can have their own story page on wiseaitechs.online, with your own AI title.
> It takes one minute: [form link]
> New to AI? Fill it in too, there is a title for you.
> Closes Monday 28 December. We reveal everything live on Thursday 31 December, 2 PM.

## 11. The data script

Save as `scripts/build-wrapped.mjs`. It has been tested; keep the logic as it is. The Moment column is optional. It writes nothing if it finds a duplicate name, an unknown skill, or something that looks like a phone number or email.

To use it: in the response Sheet choose File > Download > CSV, save it as `private/wrapped-responses.csv`, then run:

```
node scripts/build-wrapped.mjs private/wrapped-responses.csv
```

```js
// Turns the private Google Form export into the public members.json.
// Run: node scripts/build-wrapped.mjs private/wrapped-responses.csv
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const OUT = 'src/data/wrapped/members.json';
const TITLES = {
  'AI images': ['The Designer', 'You turned blank prompts into finished visuals.'],
  'AI video': ['The Director', 'You made ideas move.'],
  'Video editing': ['The Editor', 'You made every clip sharper.'],
  'Presentations': ['The Presenter', 'Your slides did the talking.'],
  'Carousels and social posts': ['The Storyteller', 'You made people stop and read.'],
  'Everyday AI assistant': ['The Organiser', 'You made AI your daily colleague.'],
  'Building small tools': ['The Toolmaker', 'You turned problems into tools.'],
  'Just getting started': ['The Explorer', 'You opened the door. That is the hardest step.'],
};

function parseCsv(text) {
  const rows = [[]];
  let cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows.at(-1).push(cell);
  const [head, ...body] = rows.filter(r => r.some(v => v.trim()));
  const keys = head.map(h => h.trim());
  return body.map(r => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}

const file = process.argv[2];
if (!file) { console.error('Give the CSV path.'); process.exit(1); }
const rows = parseCsv(readFileSync(file, 'utf8'));
const need = ['Name to show', 'Permission', 'Main AI skill', 'Lives joined', 'Made 1', 'Made 2', 'Made 3', 'Place', 'Goal for 2027', 'Approved', 'Slug'];
const missing = need.filter(k => !(k in (rows[0] ?? {})));
if (missing.length) { console.error('Missing columns: ' + missing.join(', ')); process.exit(1); }

const problems = [], seen = new Set(), members = [];
rows.forEach((r, i) => {
  // Both are required: the member's own permission, and Jasmine's check.
  if (!r.Permission.startsWith('Yes') || r.Approved.toLowerCase() !== 'yes') return;
  const at = `Row ${i + 2}`;
  const slug = (r.Slug || r['Name to show']).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return problems.push(`${at}: type a Slug in English letters.`);
  if (seen.has(slug)) return problems.push(`${at}: "${slug}" is used twice. Type a different Slug.`);
  seen.add(slug);
  const t = TITLES[r['Main AI skill']];
  if (!t) return problems.push(`${at}: unknown skill "${r['Main AI skill']}".`);
  const made = [r['Made 1'], r['Made 2'], r['Made 3']].filter(Boolean);
  const all = [r['Name to show'], r.Place, r['Goal for 2027'], r.Moment ?? '', ...made].join(' ');
  if (/(\d[\s-]?){8,}|\S+@\S+\.\S+/.test(all)) return problems.push(`${at}: looks like a phone number or email. Remove it.`);
  members.push({
    slug, name: r['Name to show'], place: r.Place, skill: r['Main AI skill'],
    title: t[0], why: t[1], made, goal: r['Goal for 2027'],
    moment: r.Moment ?? '', // optional column, written by Jasmine
    lives: r['Lives joined'].split(',').map(s => s.trim()).filter(s => s && s !== 'None yet'),
  });
});
if (problems.length) { console.error(problems.join('\n') + '\nNothing was written.'); process.exit(1); }
mkdirSync('src/data/wrapped', { recursive: true });
writeFileSync(OUT, JSON.stringify(members, null, 2) + '\n');
console.log(`${members.length} of ${rows.length} responses written to ${OUT}`);
```

## 12. First message to paste into Cursor

> Read `docs/WRAPPED_PLAN.md` and `docs/wrapped-reference.html` fully. Inspect this repo and tell me the Astro version, the layouts you will reuse, and anything in the plan that conflicts with this project. Then do Phase 1 only, and stop so I can check it.
