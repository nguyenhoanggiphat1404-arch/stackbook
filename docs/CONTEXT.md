# StackBook: project context (handoff)

Last updated: 5 Dec 2026. Built so far by Phát (product owner) with Claude. Paste this whole file to another AI to continue the work.

## 1. The problem

People who install skill packs for AI agents (Claude skills, plugins, SKILL.md files) end up with dozens or hundreds of skills. They forget what they have and don't know which one fits the task in front of them. The model has the same blind spot. Once there are too many skills, Claude Code drops some descriptions from its context to fit a character budget (about 1% of the context window), so it stops picking the right skill.

Evidence (all from 2025–2026):
- Claude Code docs say that with many skills, some descriptions are dropped to fit the listing budget: https://code.claude.com/docs/en/skills
- The per-skill description cap is 1,536 characters: https://www.getclaudeskills.com/blog/claude-code-skill-description-truncated
- Reddit post "I had 35 skills installed and couldn't name 10 of them": https://www.reddit.com/r/ClaudeCode/comments/1s9hwb1/
- A GitHub community thread calls skill activation "extremely unstable": https://github.com/orgs/community/discussions/182117
- Real test account: 293 skills installed. It has 4 different brainstorming skills and 5 chart/dataviz skills.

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
python3 stackbook.py ~/.claude/skills ~/.claude/plugins [/more/roots] -o stackbook.html
```

How it works:
1. **Scan:** finds every SKILL.md under the given roots and reads the frontmatter `name` and `description`. The plugin name comes from the nearest `.claude-plugin/plugin.json`; if there is none, the plugin is "personal". Duplicates are removed by (plugin, name).
2. **Split the description:** "what it does" is the text before "Use when..."; "when to use" is the "Use when..." part.
3. **Job grouping:** a keyword map (Docs & files, Social & content, Video & audio, Design, Data & charts, Requirements & specs, Research & planning, Writing, Other). It matches against the name plus "what it does". The first match wins.
4. **Look-alikes:** two skills are flagged as look-alikes when either is true:
   - Word-overlap (Jaccard) of their descriptions is at least 0.22.
   - Their names share a stem of 5+ letters that is not on a generic-word list (e.g. "brainstorm" and "brainstorming").
   - Each skill shows at most 3 look-alikes. Two skills from the same plugin only count when they are in the same job.
5. **Output:** one self-contained HTML file, with data embedded as JSON. Page sections:
   - Nav: logo + StackBook on the left; Popup / Plugins / Skills links in the middle; a skill-count pill and a "Browse" button on the right.
   - Hero: a two-line headline ("Every skill you have, in one place. / Search by the job, not the name."), a pill search box, and "Find a skill" and "See the popup" buttons.
   - Popup demo: a floating window on a stone stage, showing the prompt "write a PRD for a gym booking app" and 3 real matching skills plus "No skill".
   - Plugins: a tile grid with the skill count per plugin. Clicking a tile filters the list.
   - All skills: a sticky left sidebar of jobs with counts, and masonry (staggered) cards. Each card has a coloured initial tile, the name, the plugin, "What it does", a "Reach for it when..." box, an orange "Look-alike" badge, and look-alike links.

Current numbers on the test account: 293 skills, 9 jobs, 151 flagged with look-alikes.

## 7. Known issues

- Matching is keyword-based. Vietnamese and English descriptions only match through skill names. Some pairs are still missed, e.g. social-media-skills:idea-generation-and-ideation is not linked to the brainstorm skills.
- 151 of 293 flagged as look-alikes is probably too many. The flags need a human review.
- Some skills have no "Use when" text in their file, so their card has no "when to use" part.
- Cards don't have an example prompt yet.
- The Inter font loads from Google Fonts. Offline, the page falls back to the system font.
- The 16px browser-tab icon of logo D looks blurry. It may need a simpler favicon version.
- Skill locations were confirmed only on a cloud machine (~/.claude/plugins/synced/...). They have not been checked on the user's MacBook yet.

## 8. Open questions / next steps

1. Build skill-popup: Claude Code hook first, or the app skill first?
2. Public or private GitHub repo?
3. Smarter matching (embeddings or an LLM) for the popup ranking and for cross-language look-alikes.
4. Add an example prompt to each card.
5. Test target: on 10 real tasks, the popup's top 3 should contain the right skill at least 8 times.
6. Check domain availability for StackBook.

## 9. Files

- `stackbook.py`: the generator.
- `stackbook.html`: the generated website.
- `logo/d.svg`: the chosen logo.
- Planning doc (Claude Docs): https://claude.ai/artifact/Fkk8UBUA7ctHgLdKHRwgoL
