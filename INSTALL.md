# Installing StackBook

StackBook has three parts:

- **Two skills.** `stackbook` builds your handbook. `skill-popup` asks which skill to use.
- **A prompt hook.** It makes the popup appear on its own. Claude Code and Codex only.
- **An always-on rule.** It does the hook's job in agents that read rule files.

Pick your agent below. Everything comes from this one repo.

## Plugins

**Claude Code**

```
/plugin marketplace add nguyenhoanggiphat1404-arch/stackbook
/plugin install stackbook
```

**Codex and the ChatGPT desktop app**

```
codex plugin marketplace add nguyenhoanggiphat1404-arch/stackbook
```

Install StackBook from the Plugins directory, open `/hooks`, trust the StackBook hook, then start a new thread.

**Antigravity** (App, CLI and IDE)

```
agy plugin install https://github.com/nguyenhoanggiphat1404-arch/stackbook
```

**Gemini CLI**

```
gemini extensions install https://github.com/nguyenhoanggiphat1404-arch/stackbook
```

**GitHub Copilot CLI**: this repo ships `.github/plugin/`. Add it as a plugin marketplace in Copilot CLI, or use the skills route below.

**Qoder, Kimi Code, Devin, Grok**: each has its own manifest here (`.qoder-plugin/`, `.kimi-plugin/`, `.devin-plugin/`, `.grok-plugin/`). Point the agent's plugin installer at this repo.

## Skills only

Works in 70+ agents, Cursor, Windsurf, Cline, OpenCode and Kiro included:

```
npx skills add nguyenhoanggiphat1404-arch/stackbook
```

## Always-on rule

For agents that read a rules file, copy the matching file into your project (or into the agent's global rules) so the popup works without a hook:

| Agent | Copy this file | To |
| --- | --- | --- |
| Cursor | `.cursor/rules/stackbook.mdc` | `.cursor/rules/` |
| Windsurf | `.windsurf/rules/stackbook.md` | `.windsurf/rules/` |
| Cline | `.clinerules/stackbook.md` | `.clinerules/` |
| Kiro | `.kiro/steering/stackbook.md` | `.kiro/steering/` |
| GitHub Copilot | `.github/copilot-instructions.md` | `.github/` (append if you already have one) |
| Qoder | `.qoder/rules/stackbook.md` | `.qoder/rules/` |
| Codex, Amp, OpenCode and other AGENTS.md readers | `AGENTS.md` | Your project root (append if you already have one) |

All of these are copies of `rules/AGENTS.md`. To change the rule, edit that file and run `python3 scripts/build_platforms.py`.

## Just the web page

You need Python 3.8+, nothing else:

```bash
git clone https://github.com/nguyenhoanggiphat1404-arch/stackbook.git
cd stackbook
python3 skills/stackbook/scripts/stackbook.py -o ~/.stackbook/stackbook.json
```

Personal opens in your browser with your skills loaded. If you are running this remotely, add `--no-open` and transfer `stackbook.json` to your device to open it in Personal.

## Updating

**Claude Code**: run this in your terminal, then start a new session:

```
claude plugin update stackbook@stackbook
```

To get new versions on their own, run `/plugin`, open the `stackbook` marketplace and turn auto-update on.

**Other agents and skills only**: run your install command again.

## Turning the popup off

Say "turn the StackBook popup off for good". That creates `~/.config/stackbook/popup-off`. Delete the file to turn the popup back on.
