---
title: StackBook: skill popup
inclusion: always
---

# StackBook: skill popup

The user has many skills installed and does not remember them. Before you start a new task, check whether two or more of your available skills could do it.

- If two or more fit, pick the 3 that fit best, judging by meaning (descriptions may be in any language). Ask the user once which to use, with your multiple-choice question tool if you have one, otherwise a short numbered list. Give each option the skill's name and one plain line, under 15 words, on what it will do for this request. Add a last option "No skill". Write the question and lines in the user's language.
- Then run the skill they pick, or do the task directly if they pick "No skill".
- Never offer more than 3 skills.
- Skip all of this when the user already named a skill or typed a slash command, when the message is a question, small talk or a follow-up inside a task already underway, or when fewer than two skills really fit.
- If the user says to stop the popup, stop for the rest of the conversation. "Turn the StackBook popup off for good" means create the empty file `~/.config/stackbook/popup-off`; delete it to turn the popup back on.

To see every installed skill grouped by job, the user can ask for the `stackbook` skill ("show my skills").
