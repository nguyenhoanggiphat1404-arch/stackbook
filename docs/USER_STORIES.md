# StackBook web — user stories

Last updated: 15 Dec 2026. Source of truth for the next UI pass on `docs/index.html`.

The web is one HTML file on GitHub Pages, zero budget, no build step. Logic already works (live catalog, saved import, setup gate). What's missing is a UI that a non-technical person can use without feeling locked out. Stories marked **UI** can be done by a designer or a design agent without touching data logic. Stories marked **Logic** need JavaScript or backend work.

## Who we're building for

| Persona | Who | What they need | What blocks them today |
|---|---|---|---|
| **Linh, the student** | Uses Claude for essays, slides, exam prep. Never opened a terminal. | "Which skill helps me make slides from my notes?" | Skill names like `nextjs-best-practices`, English dev descriptions, "Copy install command" |
| **Minh, the marketer** | Claude + ChatGPT daily for copy and social posts. | Good writing and content skills, quickly | 1,147 cards with no starting point, no sense of what's popular |
| **Huy, the developer** | Claude Code, Codex, 200+ skills installed. | Find look-alikes, install by command, check safety | Already served; must not lose the command line when we simplify |

Priority: **P0** ship before public launch · **P1** soon after · **P2** later.

---

## Epic 1 — Community for non-technical users

### US-1.1 Start from a task, not a catalog · P0 · UI
As Linh, I want the Community page to ask what I want to do, so I don't have to scan 1,147 cards.

- Given I open Community, when the page loads, then the first thing I see is "What do you want to do today?" with 6 task tiles: Write posts and emails · Make slides · Analyse data · Design and images · Study and exams · For developers.
- When I click a tile, then the catalog filters to that task and shows the best 6–12 skills first, with a clear way back to everything.
- "For developers" is visually quieter than the other five.
- The existing job filter (`state.cJob`) and use-case ids (`USE_CASES`) can back these tiles; no new data is needed.

### US-1.2 Cards that say what I get · P0 · UI + Logic
As Linh, I want each card to tell me the result in plain Vietnamese, so I know if it's for me without reading English docs.

- Card title is an outcome ("Turn an Excel file into charts"), with the original skill name small underneath (`xlsx`).
- Description follows "You give… → you get…" in one or two lines.
- No card description starts with "This skill should be used when…".
- Logic: add optional `titleVi`, `whatVi` fields per skill. Hand-write them for the 200 most popular skills; for the rest, strip boilerplate openers and turn `kebab-case` into readable words automatically.

### US-1.3 Install without a terminal · P0 · UI
As Linh, I want one button that installs a skill into Claude, so I never see a shell command.

- Primary button reads "Add to Claude".
- Clicking it opens a small sheet with one ready-made sentence to paste into Claude, e.g. "Install this skill for me: `<command>`", a Copy button, and a one-line "Paste this into Claude and press Enter".
- The raw command stays available as a small "Developer: copy command" link on the card and in the sheet.
- Risky skills keep their locked state (already built); the sheet never opens for them.

### US-1.4 Signs of life · P1 · UI
As Minh, I want to see what other people use, so I trust a skill and feel the site is alive.

- Each card shows install count ("18,200 installs") using `downloads` (aitmpl) or `installs` (GitHub list). Real numbers only.
- Badges: "Official" for verified publishers (✓ already in data), "Trending" for the top 20 by installs, "No code needed" when the skill doesn't need a terminal.
- Each job category has its own icon colour, so the grid isn't one grey wall.

### US-1.5 Curated starter packs · P1 · UI + Logic
As Minh, I want ready-made bundles ("Starter pack for marketers"), so I can set up in one go.

- 3–5 packs at the top of Community: Students, Marketers, Business analysts, Designers, Developers.
- Each pack lists 4–6 skills and one "Add all to Claude" action that skips skills I already have (the "you already have" check exists).

### US-1.6 Keep developers fast · P0 · UI
As Huy, I want the dense grid, filters and copy-command flow to stay, so the redesign doesn't slow me down.

- A "Developer view" toggle restores the current grid, filters and command buttons.
- The choice is remembered in the browser.

---

## Epic 2 — Personal setup (built, needs polish)

### US-2.1 Personal is empty until I set it up · P0 · Done
- Personal shows no sample data. Until a handbook is imported, a 3-step setup screen replaces the whole tab: (1) pick your AI and copy the plugin install command, (2) copy `/stackbook`, (3) click or drop `stackbook.html`.
- After import the setup disappears and stays gone after reload.
- Community says "No Personal skills yet — set up the Personal tab…" instead of comparing against zero.

### US-2.2 Setup that feels guided · P1 · UI
As Linh, I want the setup to show progress and what success looks like, so I don't give up halfway.

- Each step shows a done state (tick) once completed: step 1 and 2 when their Copy button was pressed, step 3 when the file loads.
- A small screenshot or illustration per step of what she'll see in Claude.
- Clear error when the dropped file isn't a StackBook handbook ("This file doesn't look like stackbook.html. Type /stackbook in your AI to create it.").

### US-2.3 Refresh after installing new skills · P0 · Done (polish P1)
- The banner shows "updated 5 min ago · Refresh". Chrome and Edge re-read the remembered file; Safari reopens the picker.
- P1 UI: make Refresh visible at the top of Personal, not only inside the import panel.

---

## Epic 3 — Accounts and sync (Supabase Free)

### US-3.1 Optional sign-in · P1 · Logic + UI
As Minh, I want to sign in with Google or GitHub, so my profile and handbook follow me to my laptop and phone.

- The site works fully without an account. Sign-in sits in the top bar as a quiet button.
- Providers: GitHub, Google, email magic link.
- After sign-in, the onboarding profile (role, goals) is saved to the account.

### US-3.2 Sync my handbook only when I say so · P1 · Logic + UI
- A clear "Sync to my account" switch, off by default, with one line on what gets stored (skill names and descriptions, nothing else from the computer).
- Turning it off deletes the stored copy.

### US-3.3 Saved and rated skills · P2 · Logic + UI
- Heart a Community skill to save it; rate a skill after installing it.
- These ratings later feed the recommendation algorithm.

---

## Epic 4 — Sharing (step 8 of the user flow)

### US-4.1 Share my stack · P2 · Logic + UI
As Huy, I want to publish my skill set as a public page, so others can install the same setup.

- Only on an explicit "Share" click. Preview what will be public before publishing.
- The public page lists skills with "Add to Claude" for each and "Add all".

---

## Epic 5 — Mobile

### US-5.1 Community works on a phone · P0 · UI
- No horizontal scroll at 360–430px. The "Worth adding" card is not clipped.
- Task tiles in 2 columns; cards full width.
- Tap targets at least 40px high.

### US-5.2 Personal setup on a phone · P1 · UI
- Setup explains that `/stackbook` runs on a computer, and offers "Email me the steps" or a QR code to continue on desktop.

---

## Constraints for whoever builds the UI

- One self-contained `docs/index.html`, no build step, no paid fonts or services, no new JS libraries.
- Keep these working (they're tested): live aitmpl catalog + bundled fallback, `catalog-github.json` merge, locked risky skills, saved import + Refresh, setup gate, look-alike matching, VI/EN switch, dark mode.
- Don't rename element ids the script uses. If one must change, list it in the hand-off note.
- Colours: green = Personal, orange = Community. Orange `#C93D00` passes contrast on white; don't go lighter for text or buttons.
- Body text at least 13px on mobile; nothing under 12px.
- Hand back to Claude after the UI pass so the tests can be rerun before pushing.

## Done means

- A first-time visitor who has never used a terminal can find a skill for "make slides" and get it into Claude in under 2 minutes.
- A developer can still filter, compare look-alikes and copy a raw command in under 3 clicks.
- 0 console errors on desktop and mobile; no horizontal scroll at 390px.
