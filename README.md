<p align="center"><img src="logo/d.svg" width="72" alt="StackBook logo"></p>

<h1 align="center">StackBook</h1>

<p align="center">Every AI skill you have installed, in one page. Search by the job, not the name.</p>

![StackBook screenshot](docs/screenshot.png)

You installed a few skill packs, and now there are 200 skills you can't name. Claude doesn't remember them all either: past a size limit, it drops skill descriptions from its context and stops picking them. StackBook reads every `SKILL.md` on your machine and builds one local web page so you can find the right skill in seconds.

## Quick start

You need Python 3.8 or newer. Nothing else to install.

```bash
git clone https://github.com/<your-account>/stackbook.git
cd stackbook
python3 stackbook.py
```

Your browser opens `stackbook.html`. That's it.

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
python3 stackbook.py ~/my-skills ~/work/skills
```

Options: `-o file.html` to change the output name, `--no-open` to skip opening the browser.

Run it again after you add or remove skills, and the page updates.

## Coming next

- **skill-popup:** when you send a prompt, a small card shows the 3 skills that fit best, each with one line on what it will do.
- Smarter matching, so skills described in different languages still get linked.
- An online version where people share the skills they actually use.

## Run the tests

```bash
python3 -m unittest discover tests
```

## License

MIT
