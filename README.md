<p align="center"><img src="logo/d.svg" width="72" alt="StackBook logo"></p>

<h1 align="center">StackBook</h1>

<p align="center">Every AI skill you have installed, in one page. Search by the job, not the name.</p>

![StackBook screenshot](docs/screenshot.png)

You installed a few skill packs, and now there are 200 skills you can't name. Claude doesn't remember them all either: past a size limit, it drops skill descriptions from its context and stops picking them. StackBook reads every `SKILL.md` on your machine and builds one local web page so you can find the right skill in seconds.

## Install

**Claude Code** (two commands, inside Claude Code):

```
/plugin marketplace add nguyenhoanggiphat1404-arch/stackbook
/plugin install stackbook
```

**Claude desktop app:** download `stackbook.plugin` from the latest release and open it.

Then:
- Type `/stackbook` (or "show my skills") to build your skill handbook.
- Start a task as usual. When two or more skills fit, a popup offers the best 3 in your language.
- Say "turn the StackBook popup off for good" to switch the popup off.

**Just the website, no plugin:** you need Python 3.8+, nothing else.

```bash
git clone https://github.com/nguyenhoanggiphat1404-arch/stackbook.git
cd stackbook
python3 skills/stackbook/scripts/stackbook.py
```

## What you get

- **Search by job.** Type what you want to do ("write a PRD", "make a chart") and matching skills come up first.
- **Grouped by job.** Skills are sorted into writing, research, design, data, social, docs and more, with a sidebar to jump around.
- **Look-alikes flagged.** Skills that do the same thing are marked and linked, so you can pick one and stop wondering.
- **Plugin view.** See how many skills each plugin added and filter to one plugin.
- **Private.** The page is a single file on your computer. Nothing is uploaded.

## Where it looks

With no arguments, StackBook scans the folders that exist out of these:

| Folder | Used by |
| --- | --- |
| `~/.claude/skills` | Claude Code personal skills |
| `~/.claude/plugins` | Claude Code and Claude app plugins |
| `~/.codex/skills`, `~/.agents/skills` | Codex and other agents using SKILL.md |
| `.claude/skills` | Skills in the current project |

Skills somewhere else? Pass the folders yourself:

```bash
python3 skills/stackbook/scripts/stackbook.py ~/my-skills ~/work/skills
```

Options: `-o file.html` to change the output name, `--no-open` to skip opening the browser.

Run it again after you add or remove skills, and the page updates.

## How the popup works

1. A small hook checks each prompt. English and Vietnamese prompts are matched against your skills by keyword; other languages get a light filter.
2. If two or more skills fit, Claude picks the best 3 by meaning and asks you, in your language.
3. Questions, small talk and follow-ups are skipped.

On a 100-prompt test across many fields, the hook made the right call 97 times (`python3 tests/hook_cases.py`).

## Coming next

- Better matching for languages other than English and Vietnamese.
- An online version where people share the skills they actually use.

## Run the tests

```bash
python3 -m unittest discover tests   # unit tests
python3 tests/hook_cases.py          # 100-prompt popup test
```

## License

MIT
