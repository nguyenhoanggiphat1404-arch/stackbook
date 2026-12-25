<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/readme-banner-light.svg">
    <img src="docs/readme-banner.svg" width="100%" alt="StackBook: see what's inside your AI stack. Run /stackbook.">
  </picture>
</p>

<p align="center"><em>You installed 300 skills. You remember six. StackBook remembers the rest.</em></p>

<p align="center">
  <img src="https://img.shields.io/github/stars/phatnguyen16/stackbook?style=flat" alt="Stars">
  <img src="https://img.shields.io/badge/works%20with-Claude%20%C2%B7%20Codex%20%C2%B7%20ChatGPT%20%C2%B7%20Antigravity%20%C2%B7%20Gemini-26251e" alt="Works with Claude, Codex, ChatGPT, Antigravity, Gemini">
  <img src="https://img.shields.io/badge/license-MIT-f54e00" alt="MIT license">
</p>

A skill is a text file that teaches an AI assistant to do one job well, such as writing meeting notes or building a slide deck. StackBook helps you find good ones, see how they work, and keep track of the ones you have.

It comes in two parts:

- **A website**, in English or Vietnamese. Nothing to install.
- **A small plugin** for your AI tool. It lists the skills you have, and asks which one to use before a task.

**[Open StackBook on the web](https://phatnguyen16.github.io/stackbook/)**

![The Community page: a search box, role shortcuts, and ready-made sets for meetings, email, slides, Excel and documents](docs/readme/community.png)

## Start here

**Just looking?** [Open the website](https://phatnguyen16.github.io/stackbook/). Type a task in the search box, or start from one of the ready-made sets.

**Want your own skills in it?** In Claude Code, send these one at a time:

```
/plugin marketplace add phatnguyen16/stackbook
```

```
/plugin install stackbook
```

Start a new session and type `/stackbook`. Your browser opens with your handbook already filled in.

Using Codex, ChatGPT, Antigravity, Gemini, Cursor or something else? [Pick your tool](#install).

## The website

Three sections, each with its own colour. The buttons at the top switch between English and Vietnamese, and between light and dark.

### Community (orange): find a skill

2,200+ skills and plugins, plus an app, collected from aitmpl.com and GitHub.

- **Ready-made sets** for common office work: meetings, email, slides, Excel and reports, documents and translation. One button copies the install command for all three skills in a set.
- **Filters** by role, job and platform. Jobs come in two levels: pick a group such as Business, then a job inside it. Set up a profile and the list is ranked for your work.
- **Plugin view** groups skills by the repo they come from, with the big AI companies first. **Look inside** lists what a plugin holds.
- **Mod view** lists 61 mods for Claude Code: side panes, small games, safety checks. 54 come from [claude-code-templates](https://github.com/davila7/claude-code-templates/tree/main/cli-tool/components/mods), with their install counts, and 7 ship inside Claude Code. A mod is code that runs with your permissions, so open its source before you install it.
- **Source** on every GitHub skill links to the repo it lives in. When a company keeps its skills in a small side repo, the product's main repo and its stars are shown too.
- **Hot this week** sorts by GitHub stars gained in the last seven days. It also shows **Breaking out this week**, a board of fast-rising repos that StackBook has not listed or checked. Look before you install.
- **Compare**: load your handbook, and Community marks the skills you already cover and can hide them.

Every skill has its own link to share. Open it and press **Copy link**.

### Personal (green): your handbook

![Personal with the sample handbook: skill counts, look-alikes, and skills you could switch off](docs/readme/personal.png)

Type `/stackbook` or say "show my skills". StackBook finds the plugins and single skills on your computer, sorts them, and opens this page.

- **By job or by plugin.** Open a plugin to see what is inside it.
- **Look-alikes.** Skills that do the same job are linked to each other. StackBook compares names, descriptions and the instructions inside each `SKILL.md`. Open a skill to see how close the two are, or that they do the same job in different ways.
- **Clean up.** Plugins and skills that sat idle for 30 days, with a command to switch each one off. Nothing is deleted. The counts come from Claude Code's records on your computer, so use in claude.ai or Codex doesn't show.
- **More than one computer?** **Add file** merges another `stackbook.json`. **Unload** clears the handbook from the browser.

Nothing installed yet? Press **Try a sample handbook**.

In a web or phone chat, the agent can't open your browser, so it sends you `stackbook.json` instead. Drop that file into Personal.

### Anatomy (blue): see how a skill works

![Anatomy of the brainstorming skill: a small example you can tap, linked to line 32 of its SKILL.md](docs/readme/anatomy.png)

Most people never read the file behind a skill. Anatomy turns it into a small animated example you can tap through. Every Community skill has one.

- **Structure** shows what the skill does. The line of `SKILL.md` it came from is linked below, so you can check.
- **SKILL.md** shows the file itself.
- **Look inside SKILL.md** opens the file part by part, in the author's own words.

You can also paste a `SKILL.md` or open one from your computer. Your browser reads the text, picks a small drawing for each step and never runs or uploads the file. Skills from your own handbook are drawn from their description, because `stackbook.json` doesn't carry the full files.

Two pages worth a look:

- [Freefall](https://phatnguyen16.github.io/stackbook/#anatomy/community%3Agh%3Awalidboulanouar%2Ffreefall), a voice and screen app, explained with a short 3D film.
- [vnlogos](https://phatnguyen16.github.io/stackbook/#anatomy/community%3Agh%3ARinNguyens%2Fvnlogos%2Fvnlogos), a searchable library of almost 3,000 Vietnamese bank, brand, food, province and tech logos and icons.

## The popup

Once you have a few skill packs, several skills can do the same task. The popup asks before the work starts:

1. You type `help me build a web widget or artifact`.
2. If two or more of your skills fit, the agent offers up to three, with one line on what each would do, plus **No skill**.
3. You pick one, and it starts.

Questions, small talk and very short messages are left alone. It asks in your language.

In Claude Code and Codex, a small hook does a quick keyword check on each prompt, in English and Vietnamese. The agent then chooses the three by meaning. On the 1,000-prompt test in this repo it makes the right call on 983. Nearly all the misses are popups you didn't need.

If the hook breaks or Python is missing, your prompt still goes through.

| Say or type | What happens |
| --- | --- |
| `/stackbook` or "show my skills" | Scans your skills and opens your handbook on the web |
| "Which skill should I use for X?" | The 1 to 3 best skills for X, one line each |
| "Turn the StackBook popup off for good" | Creates `~/.config/stackbook/popup-off`. Delete it to turn the popup back on |

## Install

**Claude Code:** the two commands in [Start here](#start-here).

**Codex and the ChatGPT desktop app:**

```
codex plugin marketplace add phatnguyen16/stackbook
```

Then install StackBook from the Plugins directory, open `/hooks`, trust the StackBook hook, and start a new thread.

**Antigravity** (App, CLI and IDE):

```
agy plugin install https://github.com/phatnguyen16/stackbook
```

**Gemini CLI:**

```
gemini extensions install https://github.com/phatnguyen16/stackbook
```

**Any other agent** (Cursor, GitHub Copilot, Windsurf, Cline, OpenCode, Kiro and 70+ more):

```
npx skills add phatnguyen16/stackbook
```

For the popup without a hook, copy your agent's rule file from this repo. **[INSTALL.md](INSTALL.md)** has the steps for every agent.

| Platform | Popup | Handbook |
| --- | --- | --- |
| Claude Code, Codex, ChatGPT desktop | On its own (prompt hook) | Opens the web page |
| Antigravity, Gemini CLI | On its own (always-on rule) | Opens the web page |
| Cursor, Windsurf, Cline, Kiro, Copilot, Qoder (with the rule file) | On its own (always-on rule) | Opens the web page |
| Claude web, desktop and mobile chat | When the agent picks the skill | Sends `stackbook.json` to drop in |

**No plugin at all:** you need Python 3.8+, nothing else.

```bash
git clone https://github.com/phatnguyen16/stackbook.git
cd stackbook
python3 skills/stackbook/scripts/stackbook.py -o ~/.stackbook/stackbook.json
```

That scans your skills and opens the web page with them loaded. Add `--no-open` to only write the file. It looks in the usual folders of Claude Code, Codex, Gemini CLI, GitHub Copilot, Cursor, Windsurf, Cline, OpenCode, Kiro and a few others, plus the shared `~/.agents/skills`. Skills kept elsewhere? Add the folder to the end of the command.

### Update

In your terminal, then start a new session:

```
claude plugin marketplace update stackbook
claude plugin update stackbook@stackbook
```

To get new versions on their own, run `/plugin`, open **Marketplaces**, pick `stackbook` and turn auto-update on. In other agents, run the install command again.

### Uninstall

```
claude plugin uninstall stackbook@stackbook
```

Then delete `~/.stackbook`, `~/.cache/stackbook` and `~/.config/stackbook` if you want no trace left.

Only install StackBook from `phatnguyen16/stackbook` on GitHub.

## Where the data comes from

- **The catalogue** is a saved copy, kept in this repo. One part comes from aitmpl.com. The other is built from GitHub: the most-installed skills on skills.sh, plus picks added by hand. The page footer shows the date of the GitHub part.
- **Stars** and the **Breaking out this week** board are set to refresh every Sunday night, Vietnam time, through a [GitHub Action](.github/workflows/weekly-stars.yml).
- **Skill files** in Anatomy are read from their public GitHub repos when you open them.

On 24 December 2026 every listed skill was compared with its file on GitHub. Skills that were empty, broken or copied were taken out and stay out: the list, with a reason for each, is in [`removed-skills.json`](scripts/data/removed-skills.json).

StackBook does not check these skills for safety. An Anatomy page explains a skill, it doesn't vouch for it. Read a skill before you install it, and [report one](https://github.com/phatnguyen16/stackbook/issues/new/choose) that looks wrong.

## Privacy

**Your handbook stays with you.** The scan runs on your computer. Your list reaches the page in the part of the link after `#`, which browsers never send to a server. The page reads it, clears the link, and keeps the list in your browser. Your profile stays in your browser too.

**What the scan saves:** skill names, descriptions, counts and dates. It reads each `SKILL.md` to compare skills and keeps only a similarity number, not the text. For commands, hooks and app connections it saves names only, never keys or settings. It never saves your messages.

**What the website loads from elsewhere:** fonts from Google, logos and skill files from GitHub, vnlogos pictures from jsDelivr, and [GoatCounter](https://www.goatcounter.com), a visitor counter. GoatCounter also counts a few clicks, such as copying an install command, with the public skill name. Nothing from your handbook is counted.

**Text written by strangers:** skill names reach your agent's context, so StackBook drops any skill whose name isn't plain letters, numbers, `-`, `_` or `.`.

## Development

The website is plain HTML, CSS and JavaScript in `docs/`, with no build step. The plugin is in `skills/` and `hooks/`.

**Run the site locally**, then open `http://localhost:8000`:

```bash
python3 -m http.server 8000 -d docs
```

**Run the tests:**

```bash
python3 -m unittest discover tests          # unit tests
python3 scripts/build_platforms.py --check  # every agent's rule file matches rules/AGENTS.md
python3 tests/hook_cases.py                 # the 1,000-prompt popup test
```

The popup test uses the skills installed on your machine, so your score may differ.

**Refresh the stars and the weekly board:**

```bash
python3 scripts/update_repo_stars.py
python3 scripts/update_trending.py
```

**Refresh the mods:** `python3 scripts/update_mods.py` reads the install counts again and names any new mod. Our own words and icons for each mod are in `scripts/data/mods-text.json`; its picture is a line in `docs/anatomy-official-data.js`.

**Add a repo to Community:**

1. Add an entry to `scripts/data/community-picks.json`.
2. Find a logo or image in the repo's README. Save it in `docs/skill-icons/` and list it in `docs/skill-icons/sources.json`. Every added repo needs one.
3. If the skills sit in a side repo of a bigger product, or the repo was renamed, add it to `scripts/data/repo-sources.json`. The same file holds fields corrected by hand, such as an install command that would pick the wrong skill.
4. Rebuild the GitHub part of the catalogue, then refresh the stars:

```bash
python3 scripts/build_catalog.py scripts/data/skills-sh-leaderboard.json --picks scripts/data/community-picks.json -o docs/catalog-github.json
python3 scripts/update_repo_stars.py
```

Found a wrong description, a broken install command or a skill that looks unsafe? [Open an issue](https://github.com/phatnguyen16/stackbook/issues/new/choose). For a code change, run the tests first.

## Licence

[MIT](LICENSE). Icons and fonts from other projects keep their own licences, listed in [docs/licenses.txt](docs/licenses.txt). Brand logos belong to their owners and only show which tool or company a skill relates to.
