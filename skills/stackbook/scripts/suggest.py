"""Rank installed skills against a prompt. Used by the skill-popup hook.

CLI:  python3 suggest.py "write a PRD for a gym app"     -> prints top 3
Hook: reads Claude Code's UserPromptSubmit JSON on stdin and, when 2+ skills fit,
      prints context telling the agent to offer them as a pick list.
"""
import json, math, os, re, sys, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stackbook
from vi_terms import VI_ASCII, has_task_verb, is_vietnamese, starts_with_task_verb, to_english

CACHE = os.path.expanduser("~/.cache/stackbook/skills.json")
OFF_FILE = os.path.expanduser("~/.config/stackbook/popup-off")
HANDBOOK = os.path.expanduser("~/.stackbook/stackbook.json")
MIN_WORDS, MIN_SCORE, HINTS = 4, 5.0, 8


def load_skills(notes=None):
    """Installed skills, re-scanned at most every 10 minutes. When a re-scan finds skills added
    or removed, rebuild the handbook so the web's Refresh button picks them up; new ones also get a line in `notes`."""
    roots = [r for r in stackbook.DEFAULT_ROOTS if os.path.isdir(os.path.expanduser(r))]
    old = None
    try:
        with open(CACHE, encoding="utf-8") as f:
            old = json.load(f)
        if time.time() - os.path.getmtime(CACHE) < 600:
            return old
    except (OSError, ValueError):
        pass
    skills = stackbook.collect(roots)
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    with open(CACHE, "w", encoding="utf-8") as f:
        json.dump(skills, f)
    if notes is not None and old is not None:
        now, before = {s["id"] for s in skills}, {s["id"] for s in old}
        added, removed = sorted(now - before), before - now
        if added or removed:
            try:
                before_file = stackbook.read_json(HANDBOOK)
                usage = before_file.get("usage") if isinstance(before_file, dict) else None  # counted by /stackbook; reading the logs here would slow the prompt
                stackbook.write_page(skills, HANDBOOK, stackbook.collect_plugins(roots), usage)  # keep the handbook in step, uninstalls included
            except OSError:
                return skills
            if added:
                names = ", ".join(i.split(":")[-1] for i in added[:3]) + (" ..." if len(added) > 3 else "")
                notes.append(f"StackBook: {len(added)} new skill(s) installed ({names}). The handbook at {HANDBOOK} "
                             "was rebuilt. Tell the user this in one short line, and that they can click Refresh on the StackBook web.")
    return skills


STOP = stackbook.STOP - {"user", "users"}
VERBS = {"write", "make", "create", "design", "draw", "build", "turn", "plan", "help", "need", "want", "give", "show", "next", "from", "into", "with", "about", "please", "notes"}


QUESTION = re.compile(r"[?？؟]|[吗呢嗎]\s*$|か\s*$|까\s*$|^(what|how|why|when|where|which|who|is|are|can|could|does|should)\b|\b(là sao|tại sao|vì sao|thế nào|là gì)\s*$|(?<!được )\bkhông\s*$|\b(làm sao|thì sao)\b", re.I)
# English openers that tell a story ("I finished...", "my site is live") or ask for things no skill does.
NOT_A_TASK = set("i i'm i've i'd my our we we're they he she it it's the today yesterday tonight all time traffic "
                 "translate tell book install push pull commit deploy recommend remind suggest solve teach pick".split())
LEAD_IN = re.compile(r"^(please|pls|hey|ok|so|now|also|then|help me|i need to|i want to|i'd like to|i need|i want|we need to|we need|let's)\b[\s,]*", re.I)


def opens_like_task(text):
    """English tasks open with an action ('write a PRD', 'I need to build...'), not a statement."""
    low = text.lower().strip()
    while True:
        cut = LEAD_IN.sub("", low, count=1)
        if cut == low:
            break
        low = cut
    first = low.split()[0] if low.split() else ""
    return first not in NOT_A_TASK


def clean(prompt):
    """Drop system notes and other tagged blocks the app adds around the user's words."""
    prompt = re.sub(r"<([a-zA-Z_-]+)[^>]*>.*?</\1>", " ", prompt, flags=re.S)
    return re.sub(r"<[^>]+>", " ", prompt).strip()


def words(text):
    return [w for w in re.findall(r"\w{3,}", text.lower()) if w.isascii() and w not in STOP]


def tokens(text):
    return [w[:6] for w in words(text)]


def name_hit(word, name):
    """'meeting' hits skill 'meet', 'stories' hits 'userstory'."""
    flat = name.replace("-", "").replace(":", "")
    parts = re.split(r"[-:]", name)
    if word in VERBS or len(word) < 3:
        return False
    return (len(word) >= 4 and word[:4] in flat) or any(len(p) >= 3 and (word.startswith(p) or (len(word) >= 4 and p.startswith(word))) for p in parts)


def rank(prompt, skills):
    q_words = words(prompt)
    q = {w[:6] for w in q_words}
    docs = [(s, set(tokens(s["description"])), len(tokens(s["description"])) or 1) for s in skills]
    n = len(docs) or 1
    avg = sum(d[2] for d in docs) / n
    df = {}
    for _, desc, _ in docs:
        for t in desc:
            df[t] = df.get(t, 0) + 1
    scored = []
    for s, desc, length in docs:
        name = s["name"].lower()
        name_score = 6.0 * sum(1 for w in set(q_words) if name_hit(w, name))
        desc_score = sum(math.log((n + 1) / df[t]) for t in q if t in desc) / math.sqrt(max(length / avg, 1))
        score = name_score + desc_score
        if score > 0:
            scored.append((round(score, 2), s))
    scored.sort(key=lambda x: -x[0])
    return scored


def is_english(text):
    letters = [c for c in text if c.isalpha()]
    return bool(letters) and sum(c.isascii() for c in letters) / len(letters) > 0.9


def long_enough(text):
    """Word count for spaced scripts; character count for Chinese/Japanese/Thai, which use no spaces."""
    if len(text.split()) >= MIN_WORDS:
        return True
    return sum(1 for c in text if c.isalpha() and not c.isascii()) >= 10


def suggestions(prompt, skills):
    prompt = clean(prompt)
    if not long_enough(prompt) or prompt.startswith("/") or QUESTION.search(prompt):
        return []
    return matches(prompt, skills)


def matches(text, skills):
    """Skills above the bar. A strong top hit (e.g. 'bpmn') pulls in close relatives at half the bar."""
    ranked = rank(text, skills)[:HINTS]
    if not ranked:
        return []
    bar = MIN_SCORE / 2 if ranked[0][0] >= 1.5 * MIN_SCORE else MIN_SCORE
    return [(sc, s) for sc, s in ranked if sc >= bar]


def should_popup(prompt, skills):
    """English: 2+ skills must match by keyword. Other languages: keywords can't judge, so pass
    any task-length, non-question message to Claude, which picks (or skips) by meaning."""
    text = clean(prompt)
    if is_vietnamese(text):  # translate task words, then match like English
        # "kiểm tra X có lỗi không" opens with a command, so its trailing "không" is not a question
        asks = QUESTION.search(text) and not starts_with_task_verb(text)
        if asks or not long_enough(text) or not has_task_verb(text):
            return False
        ascii_words = [w for w in re.findall(r"\b[a-zA-Z]{2,}\b", text) if w.lower() not in VI_ASCII]
        english = to_english(text) + " " + " ".join(ascii_words)
        return len(matches(english, skills)) >= 2
    if is_english(text):
        return opens_like_task(text) and len(suggestions(text, skills)) >= 2
    return long_enough(text) and not text.startswith("/") and not QUESTION.search(text)


def hook():
    try:
        run_hook()
    except Exception:  # never block or nag the user: a broken hook stays silent
        pass


def run_hook():
    data = json.load(sys.stdin)
    notes = []
    skills = load_skills(notes)
    for note in notes:
        print(note)
    if os.environ.get("STACKBOOK_POPUP") == "off" or os.path.exists(OFF_FILE):
        return
    if not should_popup(data.get("prompt", ""), skills):
        return
    print("skill-popup: several installed skills may fit this request. Before doing anything else, choose the 3 skills "
          "from your available skills that fit it best, judging by meaning. Then call AskUserQuestion with one option per "
          "skill, each labelled with the skill name and one plain line on what it will do here, plus a 'No skill' option. Write the question and descriptions in the user's language. "
          "Run the skill the user picks. Skip this entirely, with no popup, if the user already named a skill, or if the message is a question, small talk or a follow-up rather than a new task (for example 'can I do X?', 'được không?' asking about something).")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        for sc, s in suggestions(" ".join(sys.argv[1:]), load_skills()):
            print(sc, s["id"])
    else:
        hook()
