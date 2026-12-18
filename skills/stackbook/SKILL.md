---
name: stackbook
description: Builds StackBook, a handbook of every installed skill grouped by job, with look-alikes flagged. Use for "what skills do I have", "show my skills", "which skill does X", cleaning up skills, or /stackbook.
---

# StackBook

Build the handbook and give it to the user.

## With a shell (Claude Code, Cowork, desktop app)

1. Run the generator from this skill's base directory:
   `python3 <base>/scripts/stackbook.py --no-open -o ~/.stackbook/stackbook.json`
   With no folder arguments it scans the usual skill folders (`~/.claude/skills`, `~/.claude/plugins`, `~/.codex/skills`, `~/.agents/skills`, `.claude/skills`). If the user keeps skills elsewhere, pass those folders as arguments.
2. If it prints "No SKILL.md files found", go to the fallback below.
3. Reply in at most 3 short lines, nothing more: the numbers the script printed (skills, look-alikes, biggest jobs), then "Drop `~/.stackbook/stackbook.json` into the Personal tab: https://nguyenhoanggiphat1404-arch.github.io/stackbook/". No file list, no table.

## Fallback without a shell (claude.ai)

Use the list of available skills in your own context. Write a handbook in the reply: group skills by job (writing, research, design, data, social, docs, other), one line each on what it does and when to reach for it, and flag skills that do the same job with a short "use X; Y only when ..." rule. Say that names are complete but some descriptions may be shortened.

## Turning the popup off or on

- Off for good (all chats, all projects): create the empty file `~/.config/stackbook/popup-off` (`mkdir -p ~/.config/stackbook && touch ~/.config/stackbook/popup-off`).
- Back on: delete that file.
- Confirm in one line which state it is now in.

## Answering "which skill should I use for X"

Skip the handbook. Name the best 1 to 3 skills from your available skills, one line each on what it would do for X.
