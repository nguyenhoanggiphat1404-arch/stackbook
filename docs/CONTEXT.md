# StackBook: project context (handoff)

Last updated: 5 Dec 2026. Project notes for contributors and AI assistants picking up the work.

## 1. The problem

People who install skill packs for AI agents (Claude skills, plugins, SKILL.md files) end up with dozens or hundreds of skills. They forget what they have and don't know which one fits the task in front of them. The model has the same blind spot. Once there are too many skills, Claude Code drops some descriptions from its context to fit a character budget (about 1% of the context window), so it stops picking the right skill.

Evidence (all from 2025–2026):
- Claude Code docs say that with many skills, some descriptions are dropped to fit the listing budget: https://code.claude.com/docs/en/skills
- The per-skill description cap is 1,536 characters: https://www.getclaudeskills.com/blog/claude-code-skill-description-truncated
- Reddit post "I had 35 skills installed and couldn't name 10 of them": https://www.reddit.com/r/ClaudeCode/comments/1s9hwb1/
- A GitHub community thread calls skill activation "extremely unstable": https://github.com/orgs/community/discussions/182117
- On a typical heavy-user machine (about 290 skills), we found 4 different brainstorming skills and 5 chart skills doing the same job.

## 2. Target user

Someone using Claude (desktop app, claude.ai or Claude Code) who has installed 2+ plugin packs and now has 50+ skills. The main focus is non-developers, because the existing tools are terminal-only.

## 3. Competitors and the gap

Existing tools, all for developers with a terminal:
- skill-checkup (https://github.com/majiayu000/skill-checkup): finds broken, competing and never-triggering skills.
- skill-doctor (https://github.com/evilstar2016/skill-doctor): CLI for duplicates, overlapping triggers and context cost.
- asm (https://github.com/luongnv89/asm): skill manager with a duplicate audit.
- skills-janitor: audit, duplicate and usage commands.
- A Reddit plugin that suggests matching skills before Claude runs. It is Claude Code only and text-based.

The gap: nothing gives a plain-language, visual answer to "for this job, use that skill", and nothing serves users without a terminal.

## 4. The product: StackBook

Two parts:

**Part 1, skill-popup (not built yet).** When the user sends a prompt, it matches the prompt against all installed skills. If at least 2 match well, it shows a choice card with the top 3 skills, each with one plain line on what it will do, plus a "No skill" option. Rules:
- Never more than 3 skills.
- Silent on small talk and short questions.
- Can be switched off.

Two ways to build it:
- Claude Code: a UserPromptSubmit hook runs on every prompt, so it is reliable.
- Desktop app / claude.ai: there are no hooks, so it has to be a skill. That is less reliable.

**Part 2, StackBook website (prototype built).** A local, one-page website listing every installed skill:
- Searchable, filtered by job and by plugin.
- Look-alike skills are flagged.
- The popup will link to it.

**Later (v2): a social network for skills.** Online version. Each skill card becomes a post: people share the skills they actually use, see what others pick for a job, and vote on the best skill in each look-alike group.

## 5. Decisions made

- **Name:** StackBook. These names were checked and are already taken in the AI-skills space: SkillStack, SkillNote, SkillDex, Popbook. Domain availability has not been checked yet.
- **Order:** run local first, online/social later.
- **Visual style:** based on the Refero "Cursor" style (https://refero.design/styles/18224e8d-4c0f-44e4-a0ef-e6553dfccc5a). Cursor's logo, font and paintings are not copied. The style's rules:
  - Colours: warm paper background #f7f7f4, brown-black ink #26251e, 60% ink for secondary text, putty cards #f2f1ed, stone stage #d9d5cf, orange #f54e00 only for small links and badges.
  - Font: Inter, weight 400.
  - Shapes: 4px card corners, 10px gutters, pill-shaped buttons, no drop shadows on cards.
- **Logo:** option D. Scattered blocks with an arrow into one sorted column, with the top of the column in orange. File: `logo/d.svg`.
  - Option A (stacked bars) was rejected because it is too close to Stack Overflow (stacked bars, orange, the word "Stack").
  - No reverse-image or trademark check has been done.

## 6. What is built: `stackbook.py`

Python 3, standard library only. Run:

```
python3 skills/stackbook/scripts/stackbook.py -o ~/.stackbook/stackbook.json
```

How it works:
1. **Scan:** follows `~/.claude/plugins/installed_plugins.json` so only installed plugins count (not everything in a marketplace), skips draft folders, then finds every active SKILL.md under the given roots and reads the frontmatter `name` and `description`. The plugin name comes from the nearest `.claude-plugin/plugin.json`; if there is none, the plugin is "personal". Duplicates are removed by (plugin, name).
2. **Split the description:** "what it does" is the text before "Use when..."; "when to use" is the "Use when..." part.
3. **Job grouping:** a keyword map with 21 jobs (Documents & writing; Email & meetings; Data & charts; Product & projects; Marketing & social; Sales & support; Finance & accounting; Legal & compliance; HR & careers; Operations; Design & UI; Images, video & audio; Research & learning; Science & health; Web, app & game dev; Testing & code review; Cloud & databases; Security; AI models & apps; Agents & automation; Everyday & other). Every job is scored: the name counts most, then "what it does", the plugin name and "when to use". The best score wins. The website shows the same jobs in two levels (`JOB_TREE` in `docs/index.html`); community skills carry a job that was set by hand.
4. **Look-alikes** (`find_overlaps`): names, descriptions and the instructions in SKILL.md are compared. Two skills are flagged when any of these is true:
   - Their instructions match by 36% or more (TF-IDF cosine), or by 25% with some overlap in the descriptions. Words that over a quarter of a plugin's skills use are its template and are ignored.
   - Word-overlap (Jaccard) of their descriptions is at least 0.22, unless less than 10% of the instructions match. Two skills from the same plugin must also be in the same job.
   - Their names share a stem of 5+ letters that is not on a generic-word list (e.g. "brainstorm" and "brainstorming"), and they are in the same job or their instructions are a little alike.
   - Each skill shows at most 3. `alike` in the JSON holds the instruction match in percent, never the text.
5. **Personal:** The script saves `{version: 2, skills, plugins}` in `~/.stackbook/stackbook.json`. `plugins` holds names only (commands, agents, hook events, MCP servers), never their settings, which can contain keys. The site still accepts the older plain array. A local `open.html` redirect opens the site with gzip-compressed, base64url-encoded data in the URL fragment. The browser imports the list, switches to Personal and clears the fragment.
6. **Manual import:** Use `--no-open` in a cloud sandbox and send the JSON file to the user. Without a shell, the agent can supply an array of objects containing `name`, `description` and `job`.

On a test machine with about 290 skills: 9 jobs, about half flagged with look-alikes.

## 7. Known issues

- Matching is keyword-based. Vietnamese and English descriptions only match through skill names. Some pairs are still missed, e.g. social-media-skills:idea-generation-and-ideation is not linked to the brainstorm skills.
- About half of all skills flagged as look-alikes is probably too many. The flags need a human review.
- Some skills have no "Use when" text in their file, so their card has no "when to use" part.
- Cards don't have an example prompt yet.
- The Inter font loads from Google Fonts. Offline, the page falls back to the system font.
- The 16px browser-tab icon of logo D looks blurry. It may need a simpler favicon version.
- Skill locations were confirmed on Linux (~/.claude/plugins/synced/...). macOS and Windows paths still need a check.

## 8. Open questions / next steps

1. Build skill-popup: Claude Code hook first, or the app skill first?
2. Public or private GitHub repo?
3. Smarter matching (embeddings or an LLM) for the popup ranking and for cross-language look-alikes.
4. Add an example prompt to each card.
5. Test target: on 10 real tasks, the popup's top 3 should contain the right skill at least 8 times.
6. Check domain availability for StackBook.

## 9. Files

- `stackbook.py`: the generator.
- `stackbook.json`: the skills and plugins the website imports (`-o x.html` still builds the old single-file page).
- `logo/d.svg`: the chosen logo.
