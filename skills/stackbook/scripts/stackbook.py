"""StackBook: build a local skill handbook website from installed SKILL.md files.

Usage: python3 stackbook.py [root ...] [-o stackbook.json] [--no-open]
With no roots, scans the usual skill folders of Claude Code, Codex and other agents.
"""
import argparse, datetime, glob, html, json, math, os, re, unicodedata, webbrowser
from collections import Counter

# Keep in step with JOB_RULES in docs/index.html (a test compares them).
JOB_RULES = [
    ("Finance & accounting", re.compile(r"\b(financ|account(ing|ant)|invoic|budget|cash ?flow|tax(es)?\b|payroll|ledger|reconcil|valuation|equity|earnings|invest|dcf\b|lbo\b|journal entr|expense|stocks?\b|bookkeep|ke toan|tai chinh|hoa don)")),
    ("Legal & compliance", re.compile(r"\b(legal|laws?\b|lawyer|contracts?\b|nda\b|complian|gdpr|privacy|litigat|patent|trademark|regulat|attorney|statut|phap ly|hop dong|luat)")),
    ("HR & careers", re.compile(r"\b(resumes?\b|cv\b|careers?\b|jobs? (application|search|interview|descri|post|offer)|cover letter|hiring|recruit|candidate|interview (prep|question)|performance review|salary|employee|nhan su|tuyen dung|xin viec)")),
    ("Email & meetings", re.compile(r"\b(emails?\b|gmail|inbox|outlook|calendar|meetings?\b|meet\b|minutes|standup|slack|google chat|to ?dos?\b|tasks? list|reminders?\b|notes\b|agenda|cuoc hop|bien ban|lich hop)")),
    ("Product & projects", re.compile(r"\b(prd\b|srs\b|brd\b|urd\b|specs?\b|specification|requirement|user ?stor|use ?cases?\b|roadmap|product (manag|owner|strateg)|backlog|acceptance|sprint|agile|scrum|stakeholder|jira|linear\b|okrs?\b|plans?\b|planning|project (manag|status|track)|brainstorm|ideation|prioriti|swot|nghiep vu|dac ta|quy trinh|yeu cau|ke hoach)")),
    ("Data & charts", re.compile(r"\b(sql\b|data\b|datasets?\b|dataframes?|analytics?\b|analy[sz]e\b|charts?\b|dashboards?\b|excel\b|xlsx|csv|spreadsheets?|google sheets?|pandas|bigquery|visuali[sz]|viz\b|plot|metrics?\b|kpis?\b|statistic|diagrams?\b|flowcharts?|mermaid|bpmn|erd\b|swimlane|d3\b|so do|bieu do|du lieu)")),
    ("Documents & writing", re.compile(r"\b(docx?\b|docs\b|documents?\b|documentation|word\b|pdfs?\b|pptx|powerpoint|slides?\b|presentation|markdown|obsidian|google drive|confluence|writ(e|ing|er)\b|rewrit|proofread|translat|humaniz|tone\b|essays?\b|readme|storytelling|tai lieu|van ban|dich thuat)")),
    ("Sales & support", re.compile(r"\b(sales?\b|crm\b|leads?\b|prospect|outreach|pipeline review|deals?\b|customers?\b|buyers?\b|support ticket|churn|quotes?\b|proposals?\b|negotiat|ecommerce|e commerce|ban hang|khach hang)")),
    ("Marketing & social", re.compile(r"\b(marketing|social|linkedin|twitter|x growth|tiktok|instagram|facebook|pinterest|threads?\b|reddit|seo\b|ads?\b|advertis|campaigns?\b|hashtag|influencer|creators?\b|audience|viral|trend|engagement|brands?\b|copywrit|content (strateg|calendar|plan|creat|pillar|audit|recycl)|captions? writ|hook writ|newsletter|landing page|conversion|growth|livestream|carousel)")),
    ("Operations", re.compile(r"\b(operations?\b|sops?\b|runbook|vendors?\b|suppliers?\b|inventory|manufactur|logistics|supply chain|capacity plan|kaizen|plant\b|warehouse|procure|van hanh|san xuat|ton kho)")),
    ("Images, video & audio", re.compile(r"\b(videos?\b|audio|music|podcast|images?\b|photos?\b|speech|voice ?overs?|voice\b|remotion|ffmpeg|hyperframes|captions\b|subtitles?|avatars?\b|sound|thumbnails?|reels?\b|shorts\b|youtube|transcri|gifs?\b|films?\b|cinema|storyboard|motion graphics|suno|kling|runway|veo)")),
    ("Design & UI", re.compile(r"\b(design|ui\b|ux\b|figma|canva\b|canvas\b|css|typograph|wireframe|mockups?|prototyp|logos?\b|icons?\b|graphics?\b|posters?\b|flyers?\b|art\b|palette|theme|accessibility|a11y|animations?\b|shaders?\b|templates?\b|thiet ke|giao dien)")),
    ("Science & health", re.compile(r"\b(scien(ce|tific)|bio|chem|genom|genes?\b|genetic|protein|clinical|medical|health|drugs?\b|molecul|rna|dna|sequencing|quantum|physics|math|patients?\b|disease|pathway|variants?\b|single cell|omics|astro)")),
    ("Security", re.compile(r"\b(secur|vulnerab|pentest|penetration|threats?\b|exploit|attacks?\b|malware|secrets?\b|owasp|xss\b|injection|privilege|bao mat)")),
    ("AI models & apps", re.compile(r"\b(llms?\b|rag\b|embeddings?|fine ?tun|inference|transformers?\b|vector (database|store|search)|gemini|openai|claude api|anthropic sdk|langchain|machine learning|neural|gpus?\b|tpus?\b|hugging ?face|genai|ai (apps?|agents?|models?|api)|agent platform|training|quanti[sz]|models?\b)")),
    ("Cloud & databases", re.compile(r"\b(cloud|aws\b|azure|gcp\b|gke\b|kubernetes|k8s|docker|terraform|deploy|devops|ci.?cd\b|infrastructure|servers?\b|serverless|databases?\b|postgres|mysql|mongodb|redis|supabase|firebase|monitoring|observab|incident|vercel|netlify|cloudflare|clusters?\b|vms?\b|storage)")),
    ("Testing & code review", re.compile(r"\b(tests?\b|testing|tdd\b|qa\b|debug|bugs?\b|code review|review(s|ing)? (code|prs?|pull)|pull requests?|prs?\b|lint|refactor|clean code|git\b|github|commits?\b|worktree|codebase|tech(nical)? debt|playwright|kiem thu|sua loi)")),
    ("Web, app & game dev", re.compile(r"\b(react|next\.?js|vue|svelte|angular|typescript|javascript|python\b|rust\b|golang|java\b|swift|kotlin|flutter|php\b|ruby|android|ios\b|iphone|macos|mobile app|web ?apps?\b|web pages?\b|websites?\b|web artifacts?|widgets?\b|frontend|backend|full ?stack|apis?\b|sdk\b|tailwind|shadcn|games?\b|three\.?js|extensions?\b|cli\b|programming|architecture|lap trinh)")),
    ("Agents & automation", re.compile(r"\b(agents?\b|subagents?|mcp\b|skills?\b|plugins?\b|hooks?\b|slash commands?|claude code|cowork|codex|automat|workflows?\b|n8n|zapier|browser|computer use|memory|context window|tokens?\b|prompts?\b)")),
    ("Research & learning", re.compile(r"\b(research|search\b|scrap|crawl|literature|stud(y|ies|ying)\b|learn|teach|tutor|flashcards?|exams?\b|quiz|citations?|papers?\b|knowledge|summari[sz]|explain|decisions?\b|think|argu|objections?|critique|steelman|eli5|hoc tap|nghien cuu|on thi)")),
]
STOP = set("a an and or the to of for in on with when use this that is are be it as by from your you any into its their them like such who what which user users skill skills claude".split())


GENERIC = {"create", "generate", "implement", "development", "builder", "writing", "planning", "design", "use", "check", "review", "edit", "make", "build", "write", "writer", "growth", "post", "script", "page", "test", "product", "claude", "content", "social", "media", "skills", "canva", "figma", "remotion", "image", "video", "creator", "instagram", "tiktok", "youtube", "linkedin", "pinterest", "threads", "facebook", "doc"}


SAFE_NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}")


def read_skill(path):
    with open(path, encoding="utf-8-sig", errors="ignore") as f:
        text = f.read()
    m = re.match(r"---\s*\n(.*?)\n---", text, re.S)
    meta, lines, i = {}, m.group(1).splitlines() if m else [], 0
    while i < len(lines):
        k, _, v = lines[i].partition(":")
        i += 1
        if not v or lines[i - 1].startswith((" ", "\t")):
            continue
        v = v.strip()
        if v in (">", ">-", ">+", "|", "|-", "|+"):  # YAML block scalar: gather indented lines
            block = []
            while i < len(lines) and (lines[i].startswith((" ", "\t")) or not lines[i].strip()):
                block.append(lines[i].strip())
                i += 1
            v = " ".join(b for b in block if b)
        meta[k.strip()] = v.strip('"').strip("'").replace("\\n", " ").replace('\\"', '"').replace("''", "'")
    # same fallbacks as Claude Code: the folder is the name, the first paragraph is the description
    if not meta.get("description"):
        body = (p.strip() for p in re.split(r"\n\s*\n", re.sub(r"(?m)^#.*$", "", text[m.end():] if m else text)))
        meta["description"] = " ".join(next((p for p in body if p), "").split())[:300]
    # names from other people's files reach Claude's context: allow plain names only
    if not SAFE_NAME.fullmatch(meta.get("name", "")):
        meta["name"] = os.path.basename(os.path.dirname(os.path.abspath(path)))
    return meta if SAFE_NAME.fullmatch(meta["name"]) and meta["description"] else None


MANIFESTS = (".claude-plugin", ".codex-plugin")


def read_json(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return None


def installed_dirs(root):
    """Folders to scan under `root`. In ~/.claude/plugins only installed plugins count: `marketplaces/`
    also holds every plugin the user could install, so follow installed_plugins.json when it is there."""
    root = os.path.expanduser(root)
    record = read_json(os.path.join(root, "installed_plugins.json"))
    if not isinstance(record, dict) or not isinstance(record.get("plugins"), dict):
        return [root]
    dirs, missing = [os.path.join(root, "synced")], set()
    for key, entries in record["plugins"].items():
        for e in entries if isinstance(entries, list) else [entries]:
            path = e.get("installPath") if isinstance(e, dict) else None
            if path and os.path.isdir(path):
                dirs.append(path)
            else:
                missing.add(key.split("@")[0])
    if missing:  # plugins from a local marketplace run from its folder, not from the recorded path
        known = read_json(os.path.join(root, "known_marketplaces.json"))
        places = [m.get("installLocation") for m in known.values() if isinstance(m, dict)] if isinstance(known, dict) else []
        for place in [os.path.join(root, "marketplaces")] + [p for p in places if p]:
            for m in glob.glob(os.path.join(place, "**", ".claude-plugin", "plugin.json"), recursive=True):
                if (read_json(m) or {}).get("name") in missing:
                    dirs.append(os.path.dirname(os.path.dirname(m)))
    return list(dict.fromkeys(d for d in dirs if os.path.isdir(d)))


def plugin_root(path):
    """The plugin folder a file sits in, or None."""
    d = os.path.dirname(path)
    while d and os.path.dirname(d) != d:
        if any(os.path.exists(os.path.join(d, m, "plugin.json")) for m in MANIFESTS):
            return d
        d = os.path.dirname(d)
    return None


def is_active(path):
    """A plugin loads its root SKILL.md, skills/ and the folders its manifest lists. Other folders are drafts."""
    d = plugin_root(path)
    if not d:
        return True
    extra = next((m for m in (read_json(os.path.join(d, x, "plugin.json")) for x in MANIFESTS) if isinstance(m, dict)), {}).get("skills") or []
    folders = ["skills"] + [e for e in ([extra] if isinstance(extra, str) else extra) if isinstance(e, str)]
    rel = os.path.relpath(path, d)
    return rel == "SKILL.md" or any(rel.startswith(os.path.normpath(f) + os.sep) for f in folders) or any(os.path.normpath(f) == "." for f in folders)


def millis(iso):
    try:
        return int(datetime.datetime.fromisoformat(str(iso).replace("Z", "+00:00")).timestamp() * 1000)
    except ValueError:
        return 0


def plugin_records(roots):
    """Plugin name -> its `name@marketplace` id, install date, and whether the user switched it off."""
    out = {}
    for root in map(os.path.expanduser, roots):
        record = read_json(os.path.join(root, "installed_plugins.json"))
        settings = read_json(os.path.join(os.path.dirname(root), "settings.json"))
        enabled = settings.get("enabledPlugins") if isinstance(settings, dict) else None
        plugins = record.get("plugins") if isinstance(record, dict) else None
        for key, entries in (plugins if isinstance(plugins, dict) else {}).items():
            if not re.fullmatch(r"[A-Za-z0-9][\w.-]*@[\w.-]+", key):
                continue
            dates = [millis(e.get("installedAt")) for e in (entries if isinstance(entries, list) else [entries]) if isinstance(e, dict)]
            out[key.split("@")[0]] = {"source": key, "added": max(dates, default=0),
                                      **({"off": True} if isinstance(enabled, dict) and enabled.get(key) is False else {})}
    return out


def read_usage(skills, plugins, home="~"):
    """How often each skill and plugin ran in Claude Code on this machine: names, counts and dates only.

    Two local sources: the running totals in ~/.claude.json, and the session logs in ~/.claude/projects
    (kept 30 days by default). Message text is never copied. None when neither exists."""
    home, uses, seen, since = os.path.expanduser(home), {}, set(), 0

    def add(name, when):
        n, last = uses.get(name, (0, 0))
        uses[name] = (n + 1, max(last, when))

    for path in glob.glob(os.path.join(home, ".claude", "projects", "**", "*.jsonl"), recursive=True):
        first = 0
        with open(path, encoding="utf-8", errors="ignore") as f:
            for line in f:
                if first and not any(k in line for k in ('"Skill"', '"Agent"', '"Task"', "mcp__plugin_", "<command-name>")):
                    continue
                try:
                    row = json.loads(line)
                    when = millis(row.get("timestamp"))
                    content = (row.get("message") or {}).get("content")
                except (ValueError, AttributeError):
                    continue
                first = first or when
                if isinstance(content, str):  # a typed /command
                    m = re.match(r"\s*(?:<command-message>[^<]*</command-message>\s*)?<command-name>/([\w:.-]+)</command-name>", content)
                    if m and row.get("uuid") not in seen:
                        seen.add(row.get("uuid"))
                        add(m.group(1), when)
                for b in content if isinstance(content, list) else []:
                    if not isinstance(b, dict) or b.get("type") != "tool_use" or b.get("id") in seen:
                        continue
                    seen.add(b.get("id"))  # resumed sessions repeat earlier calls
                    tool, args = str(b.get("name")), b.get("input") if isinstance(b.get("input"), dict) else {}
                    used = args.get("skill") if tool == "Skill" else args.get("subagent_type") if tool in ("Agent", "Task") else tool if tool.startswith("mcp__plugin_") else None
                    if used:
                        add(str(used).lstrip("/"), when)
        since = min(since, first) if since and first else since or first
    config = read_json(os.path.join(home, ".claude.json"))
    totals = config.get("skillUsage") if isinstance(config, dict) else None
    for name, u in (totals if isinstance(totals, dict) else {}).items():
        if isinstance(u, dict) and isinstance(u.get("usageCount"), (int, float)):
            n, last = uses.get(name, (0, 0))
            uses[name] = (max(n, int(u["usageCount"])), max(last, int(u.get("lastUsedAt") or 0)))
    if not since and not uses:
        return None

    def total(match):
        hit = [v for k, v in uses.items() if match(k)]
        return [sum(n for n, _ in hit), max((d for _, d in hit), default=0)]

    out = {"since": since, "skills": {}, "plugins": {}}
    for s in skills:
        if "added" in s:
            out["skills"][s["id"]] = total(lambda k: k in (s["id"], s["name"]))
    for p in plugins:
        own = {s["name"] for s in skills if s["plugin"] == p["name"]} | set(p["commands"]) | set(p["agents"])
        out["plugins"][p["name"]] = total(lambda k: k in own or k.startswith((p["name"] + ":", "mcp__plugin_" + p["name"] + "_")))
    return out


def collect_plugins(roots):
    """What each installed plugin adds besides skills: commands, agents, hook events and MCP servers.
    Names only: MCP and hook settings can hold keys and tokens, so their values are never copied."""
    out, records = {}, plugin_records(roots)
    for root in (d for r in roots for d in installed_dirs(r)):
        for kind in MANIFESTS:
            for path in sorted(glob.glob(os.path.join(root, "**", kind, "plugin.json"), recursive=True)):
                d, meta = os.path.dirname(os.path.dirname(path)), read_json(path)
                name = meta.get("name") if isinstance(meta, dict) else None
                if not SAFE_NAME.fullmatch(str(name or "")) or name in out:
                    continue

                def part(field, default, key):
                    """The keys of an inline object, or of the JSON file the manifest points to."""
                    v = meta.get(field)
                    if not isinstance(v, dict):
                        f = os.path.realpath(os.path.join(d, v if isinstance(v, str) else default))
                        v = read_json(f) if f.startswith(os.path.realpath(d) + os.sep) else None
                    v = v.get(key, v) if isinstance(v, dict) else {}
                    return sorted(str(k)[:60] for k in v) if isinstance(v, dict) else []

                def files(folder):
                    return sorted(os.path.splitext(f)[0][:60] for f in os.listdir(os.path.join(d, folder)) if f.endswith(".md")) if os.path.isdir(os.path.join(d, folder)) else []

                out[name] = {"name": name, "version": str(meta.get("version") or "")[:20], "description": str(meta.get("description") or "")[:300],
                             "commands": files("commands"), "agents": files("agents"),
                             "hooks": part("hooks", os.path.join("hooks", "hooks.json"), "hooks"), "mcp": part("mcpServers", ".mcp.json", "mcpServers"),
                             **records.get(name, {})}
    return [out[n] for n in sorted(out)]


def plugin_name(path):
    d = os.path.dirname(path)
    # Stop at the filesystem root: dirname("/") == "/" and dirname("C:\\") == "C:\\".
    while d and os.path.dirname(d) != d:
        pj = os.path.join(d, ".claude-plugin", "plugin.json")
        if os.path.exists(pj):
            try:
                with open(pj, encoding="utf-8") as f:
                    name = json.load(f).get("name") or os.path.basename(d)
            except (ValueError, OSError, AttributeError):
                name = os.path.basename(d)
            return name if SAFE_NAME.fullmatch(str(name)) else "unnamed-plugin"
        d = os.path.dirname(d)
    return "personal"


def split_desc(desc):
    m = re.search(r"\b(Use (?:this )?(?:skill )?(?:when|whenever|for|to)\b.*)", desc, re.I)
    what = desc[: m.start()].strip() if m and m.start() > 0 else desc.split(". ")[0]
    when = m.group(1) if m else ""
    return what.rstrip(". ") + ".", when


def words(s):
    return {w for w in re.findall(r"[a-z]{3,}", s.lower()) if w not in STOP}


def stems(name):
    return {w[:7] for w in words(name.replace("-", " ")) if len(w) >= 5 and w not in GENERIC}


def fold(s):
    """Lowercase without accents, so Vietnamese descriptions match plain keywords."""
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return s.lower().replace("\u0111", "d").replace("-", " ")


def job_of(s):
    """Best-scoring job: the name counts most, then what it does, the plugin it came in, and when to use it."""
    plugin = "" if s["plugin"] == "personal" else s["plugin"]
    parts = [(fold(t), w) for t, w in ((s["name"], 3), (s["what"], 2), (plugin, 1), (s["when"], 0.5))]
    best, top = "Everyday & other", 0
    for job, rx in JOB_RULES:
        hits = [(len(set(rx.findall(t))), w) for t, w in parts]
        score = sum(w * (0.75 + min(n, 3) / 4) for n, w in hits if n)
        if score > top:
            best, top = job, score
    return best


def upkeep(path, meta):
    """What the website's clean-up list needs to know about one skill file."""
    full = os.path.abspath(path).replace(os.sep, "/")
    out = {"tokens": os.path.getsize(path) // 4}  # rough: 4 bytes per token
    if meta.get("disable-model-invocation", "").lower() == "true":
        out["listed"] = False  # its description is not sent to the model
    if "/.claude/" in full:  # only Claude Code keeps a usage record we can read
        out["added"] = int(os.path.getmtime(path) * 1000)
        home = os.path.expanduser("~/.claude/skills").replace(os.sep, "/")
        folder = os.path.basename(os.path.dirname(full))
        if full == f"{home}/{folder}/SKILL.md" and SAFE_NAME.fullmatch(folder):
            out["folder"] = folder
    return out


def content_words(path):
    """How often each word appears in a skill's instructions, in any language."""
    with open(path, encoding="utf-8-sig", errors="ignore") as f:
        text = re.sub(r"\A---\s*\n.*?\n---", "", f.read(), flags=re.S)
    return Counter(w for w in re.findall(r"[^\W\d_]{3,}", text.lower()) if w not in STOP)


def content_likeness(skills, counts):
    """{(id, id): 0..1} for skills whose instructions share words (TF-IDF cosine).

    Words that over a quarter of a plugin's skills use are its house template, not what one skill does, so they don't count."""
    plugins = {}
    for s in skills:
        if s["plugin"] != "personal":
            plugins.setdefault(s["plugin"], []).append(s["id"])
    template = {}
    for name, ids in plugins.items():
        if len(ids) > 3:
            used = Counter(w for i in ids for w in counts[i])
            template[name] = {w for w, n in used.items() if n > len(ids) / 4}
    own = {s["id"]: {w: n for w, n in counts[s["id"]].items() if w not in template.get(s["plugin"], ())} for s in skills}
    spread, index, out, judged = Counter(w for c in own.values() for w in c), {}, {}, set()
    for i, c in own.items():
        vec = {w: (1 + math.log(n)) * math.log(1 + len(own) / spread[w]) for w, n in c.items()}
        size = math.sqrt(sum(x * x for x in vec.values()))
        if len(c) < 20 or not size:  # too short to judge
            continue
        judged.add(i)
        for w, x in vec.items():
            for j, y in index.get(w, ()):
                out[j, i] = out.get((j, i), 0) + x / size * y
            index.setdefault(w, []).append((i, x / size))
    return out, judged


def find_overlaps(skills, counts):
    """Flag skills that do the same job, judged by name, description and instructions.
    `alike` keeps how much of the instructions match, in percent, for the website."""
    content, judged = content_likeness(skills, counts)
    desc = {s["id"]: words(s["name"].replace("-", " ") + " " + s["description"]) for s in skills}
    for s in skills:
        sims = []
        for o in skills:
            a, b = s["id"], o["id"]
            if a == b:
                continue
            known = a in judged and b in judged
            c = content.get((a, b)) or content.get((b, a)) or 0
            d = len(desc[a] & desc[b]) / (len(desc[a] | desc[b]) or 1)
            same_job = s["job"] == o["job"]
            by_text = d >= 0.22 and (same_job or s["plugin"] != o["plugin"]) and (not known or c >= 0.1)
            by_name = (same_job or c >= 0.05) and bool(stems(s["name"]) & stems(o["name"]))
            if c >= 0.36 or c >= 0.25 and d >= 0.12 or by_text or by_name:
                sims.append((c + d, b, round(c * 100) if known else None))
        sims = sorted(sims, key=lambda x: (-x[0], x[1]))[:3]
        s["overlaps"] = [b for _, b, _ in sims]
        alike = {b: c for _, b, c in sims if c is not None}
        if alike:
            s["alike"] = alike


def collect(roots):
    seen, skills, counts = set(), [], {}
    for root in (d for r in roots for d in installed_dirs(r)):
        for path in glob.glob(os.path.join(root, "**", "SKILL.md"), recursive=True):
            meta = read_skill(path) if is_active(path) else None
            if not meta:
                continue
            plug = plugin_name(path)
            key = (plug, meta["name"])
            if key in seen:
                continue
            seen.add(key)
            what, when = split_desc(meta["description"])
            skills.append({"id": f"{plug}:{meta['name']}", "name": meta["name"], "plugin": plug,
                           "description": meta["description"], "what": what, "when": when, **upkeep(path, meta)})
            counts[skills[-1]["id"]] = content_words(path)
    for s in skills:
        s["job"] = job_of(s)
    find_overlaps(skills, counts)
    return sorted(skills, key=lambda s: (s["job"], s["id"]))


PAGE = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>StackBook</title><link rel="icon" href="__LOGO__">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"><style>
:root{--ink:#26251e;--ink60:rgba(38,37,30,.6);--rule:rgba(38,37,30,.1);--edge:rgba(38,37,30,.025);--paper:#f7f7f4;--putty:#f2f1ed;--inset:#ebeae5;--control:#e6e5e0;--pill:#cdcdc9;--stone:#d9d5cf;--sage:#cfcebc;--orange:#f54e00}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{font:400 16px/1.5 Inter,system-ui,sans-serif;margin:0;background:var(--paper);color:var(--ink);letter-spacing:.005em}
a{color:inherit;text-decoration:none}.wrap{max-width:1280px;margin:0 auto;padding:0 48px}
nav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:72px}
.logo{display:flex;align-items:center;gap:8px;font-weight:500;letter-spacing:.04em;font-size:15px;text-transform:uppercase}
.mark{width:24px;height:24px}.mark i{position:absolute;left:0;right:0;height:5px;border-radius:1px;background:var(--ink)}
.mark i:nth-child(1){top:0}.mark i:nth-child(2){top:6.5px;opacity:.6}.mark i:nth-child(3){top:13px;opacity:.3}
.links{display:flex;gap:36px;font-size:16px}.links a:hover{color:var(--ink60)}
.right{display:flex;justify-content:flex-end;gap:8px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:6px 15px;font:400 15px Inter,system-ui,sans-serif;border:1px solid transparent;cursor:pointer;background:none;color:var(--ink)}
.pill.out{border-color:var(--pill)}.pill.dark{background:var(--ink);color:var(--paper)}.pill.soft{background:var(--control);border-color:var(--edge)}
.pill.big{padding:13px 22px;font-size:17px}
.hero{padding:112px 0 44px}h1{font-weight:400;font-size:40px;line-height:1.15;letter-spacing:-.02em;margin:0 0 30px}h1 span{display:block;color:var(--ink60)}
.searchrow{display:flex;gap:10px;flex-wrap:wrap}#q{flex:0 1 460px;padding:13px 22px;font:400 17px Inter,system-ui,sans-serif;color:var(--ink);background:var(--control);border:1px solid var(--edge);border-radius:99px;outline:none}
#q::placeholder{color:var(--ink60)}#q:focus{border-color:var(--pill);background:var(--putty)}
.stage{background:var(--stone);border-radius:4px;padding:56px 24px;display:flex;justify-content:center;margin-top:20px}
.win{width:100%;max-width:720px;background:var(--paper);border-radius:10px;box-shadow:0 30px 60px rgba(38,37,30,.18),0 0 0 1px var(--rule);overflow:hidden}
.bar{display:grid;grid-template-columns:60px 1fr 60px;align-items:center;height:34px;border-bottom:1px solid var(--rule);background:var(--putty);font-size:13px;color:var(--ink60);text-align:center}
.dots{display:flex;gap:6px;padding-left:12px}.dots i{width:10px;height:10px;border-radius:50%;background:var(--pill)}
.chat{padding:22px 24px;font-size:15px}.prompt{background:var(--putty);border:1px solid var(--rule);border-radius:6px;padding:10px 14px;margin-bottom:16px}
.ask{color:var(--ink60);font-size:13px;margin-bottom:8px}.opt{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--rule);border-radius:6px;margin-bottom:6px}
.opt:first-of-type{background:var(--inset)}.radio{width:14px;height:14px;border:1px solid var(--ink60);border-radius:50%;margin-top:4px;flex:none}.opt:first-of-type .radio{border:4px solid var(--ink)}
.opt b{font-weight:500}.opt div span{color:var(--ink60)}.caption{text-align:center;font-size:14px;color:var(--ink60);margin:14px 0 0}
section.block{padding:90px 0 0}.lead{font-size:22px;letter-spacing:-.005em;margin:0 0 6px}.lead span{color:var(--ink60)}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:24px}
.tile{background:var(--putty);border:1px solid var(--edge);border-radius:4px;height:110px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font:400 17px Inter,system-ui,sans-serif;color:var(--ink)}
.tile small{font-size:13px;color:var(--ink60)}.tile:hover,.tile[aria-pressed=true]{background:var(--inset)}.tile[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--ink)}
.seg{display:inline-flex;flex-wrap:wrap;background:var(--control);border-radius:99px;padding:4px;margin-top:24px}
.seg button{border:0;background:none;border-radius:99px;padding:8px 16px;font:400 15px Inter,system-ui,sans-serif;color:var(--ink60);cursor:pointer}
.seg button[aria-pressed=true]{background:var(--paper);color:var(--ink);box-shadow:0 1px 2px rgba(38,37,30,.12)}
.layout{display:grid;grid-template-columns:220px 1fr;gap:40px;margin-top:28px;align-items:start}
.side{position:sticky;top:20px;display:flex;flex-direction:column;gap:2px}.side button{display:flex;justify-content:space-between;border:0;background:none;text-align:left;padding:8px 12px;border-radius:4px;font:400 15px Inter,system-ui,sans-serif;color:var(--ink60);cursor:pointer}
.side button:hover{color:var(--ink)}.side button[aria-pressed=true]{background:var(--putty);color:var(--ink)}.side button span{color:var(--ink60)}
.side .sl{font-size:13px;color:var(--ink60);padding:0 12px 8px;letter-spacing:.04em;text-transform:uppercase}
h2{font-weight:400;font-size:26px;letter-spacing:-.02em;margin:0 0 16px}main h2:not(:first-child){margin-top:56px}h2 span{color:var(--ink60)}
.grid{columns:2 300px;column-gap:10px}.grid .card{break-inside:avoid;margin-bottom:10px}
.av{width:38px;height:38px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none;color:var(--ink)}
.head{display:flex;gap:12px;align-items:center}.quote{margin-top:14px;padding:12px 14px;background:var(--inset);border-radius:4px;font-size:15px}.quote b{font-weight:500}
.card{background:var(--putty);border:1px solid var(--edge);border-radius:4px;padding:20px;scroll-margin-top:24px}.card:target{box-shadow:inset 0 0 0 1px var(--ink)}
.top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.id{font-size:22px;letter-spacing:-.01em;line-height:1.25;word-break:break-word}
.badge{flex:none;font-size:13px;color:var(--orange);background:rgba(245,78,0,.1);border-radius:6px;padding:2px 8px}
.plug{font-size:15px;color:var(--ink60);margin-top:2px}.lbl{font-size:15px;color:var(--ink60);margin-top:18px;padding-bottom:8px;border-bottom:1px solid var(--rule)}
.txt{font-size:15px;margin-top:10px}.ov{list-style:none;padding:0;margin:10px 0 0;font-size:15px}.ov li{display:flex;gap:10px;margin-top:6px}.ov li:before{content:"\\2713";color:var(--ink60)}
.ov a{color:var(--orange)}.ov a:hover{text-decoration:underline}.empty{color:var(--ink60);padding:40px 0}
footer{margin-top:110px;background:var(--putty);padding:40px 0;font-size:14px;color:var(--ink60)}
@media(max-width:800px){.layout{grid-template-columns:1fr}.side{position:static;flex-direction:row;flex-wrap:wrap}.wrap{padding:0 20px}.links{display:none}nav{grid-template-columns:1fr 1fr}h1{font-size:30px}}
</style></head><body>
<div class="wrap"><nav><a class="logo" href="#"><img class="mark" src="__LOGO__" alt="">StackBook</a>
<div class="links"><a href="#popup">Popup</a><a href="#plugins">Plugins</a><a href="#skills">Skills</a></div>
<div class="right"><span class="pill out" id="stats"></span><a class="pill dark" href="#skills">Browse</a></div></nav>
<section class="hero"><h1>Every skill you have, in one place.<span>Search by the job, not the name.</span></h1>
<div class="searchrow"><input id="q" type="search" placeholder="What do you want to do?" aria-label="Search skills"><a class="pill big dark" href="#skills">Find a skill &rarr;</a><a class="pill big soft" href="#popup">See the popup &rarr;</a></div></section>
<div class="stage" id="popup"><div class="win"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div>skill-popup</div><div></div></div>
<div class="chat"><div class="prompt">write a PRD for a gym booking app</div><div class="ask">3 skills fit this. Pick one:</div>__POPUP__
<div class="opt"><span class="radio"></span><div><b>No skill</b> <span>&middot; answer normally</span></div></div></div></div></div>
<p class="caption">The popup shows up only when two or more skills fit, and never more than three.</p>
<section class="block" id="plugins"><p class="lead">Your plugins. <span>Tap one to see only its skills.</span></p><div class="tiles" id="tiles"></div></section>
<section class="block" id="skills"><p class="lead">All skills. <span>Grouped by the job they do.</span></p><div class="layout"><aside class="side" id="seg"><div class="sl">Jobs</div></aside><main id="main"></main></div></section></div>
<footer><div class="wrap">StackBook &middot; built locally from the SKILL.md files on this machine. Nothing leaves your computer.</div></footer>
<script>
const S=__DATA__;const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let job=null,plug=null;const TONES=['#d9d5cf','#cfcebc','#b6b9be','#cac6be','#e6e5e0'];const jobs=[...new Set(S.map(s=>s.job))];
document.getElementById('stats').textContent=S.length+' skills';
const seg=document.getElementById('seg');
['All',...jobs].forEach(j=>{const b=document.createElement('button');b.innerHTML=esc(j)+'<span>'+(j==='All'?S.length:S.filter(s=>s.job===j).length)+'</span>';b.setAttribute('aria-pressed',j==='All');
b.onclick=()=>{job=j==='All'?null:j;seg.querySelectorAll('button').forEach(c=>c.setAttribute('aria-pressed',c===b));draw();document.getElementById('skills').scrollIntoView()};seg.appendChild(b)});
const counts={};S.forEach(s=>counts[s.plugin]=(counts[s.plugin]||0)+1);const tiles=document.getElementById('tiles');
Object.entries(counts).sort((a,b)=>b[1]-a[1]).forEach(([p,n])=>{const t=document.createElement('button');t.className='tile';t.setAttribute('aria-pressed',false);
t.innerHTML=esc(p)+'<small>'+n+(n===1?' skill':' skills')+'</small>';t.onclick=()=>{plug=plug===p?null:p;tiles.querySelectorAll('.tile').forEach(x=>x.setAttribute('aria-pressed',x===t&&plug===p));draw();location.hash='skills'};tiles.appendChild(t)});
function score(s,q){if(!q)return 1;const t=(s.id+' '+s.description).toLowerCase();return q.split(/\\s+/).filter(w=>w.length>1&&t.includes(w)).length}
function draw(){const q=document.getElementById('q').value.toLowerCase().trim();let h='';
for(const j of jobs){if(job&&j!==job)continue;const list=S.filter(s=>s.job===j&&(!plug||s.plugin===plug)).map(s=>[score(s,q),s]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
if(!list.length)continue;h+='<h2>'+esc(j)+' <span>'+list.length+'</span></h2><div class="grid">';
for(const s of list){const tone=TONES[[...s.plugin].reduce((a,c)=>a+c.charCodeAt(0),0)%TONES.length];
h+='<div class="card" id="'+esc(s.id)+'"><div class="top"><div class="head"><div class="av" style="background:'+tone+'">'+esc(s.name[0].toUpperCase())+'</div><div><div class="id">'+esc(s.name)+'</div><div class="plug">'+esc(s.plugin)+'</div></div></div>'+(s.overlaps.length?'<span class="badge">Look-alike</span>':'')+'</div>'+
'<div class="txt" style="margin-top:14px">'+esc(s.what)+'</div>'+
(s.when?'<div class="quote"><b>Reach for it</b> '+esc(s.when.replace(/^Use (this )?(skill )?/i,''))+'</div>':'')+
(s.overlaps.length?'<div class="lbl">Looks like</div><ul class="ov">'+s.overlaps.map(o=>'<li><a href="#'+esc(o)+'">'+esc(o)+'</a></li>').join('')+'</ul>':'')+'</div>'}h+='</div>'}
document.getElementById('main').innerHTML=h||'<p class="empty">No skill matches. Try other words.</p>'}
document.getElementById('q').oninput=()=>{draw();};document.getElementById('q').onkeydown=e=>{if(e.key==='Enter')location.hash='skills'};draw();
</script></body></html>"""


LOGO = "data:image/svg+xml," + '%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20x%3D%228%22%20y%3D%2210%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%2326251e%22%20opacity%3D%22.3%22%20transform%3D%22rotate%28-14%2014%2016%29%22/%3E%3Crect%20x%3D%2224%22%20y%3D%228%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%2326251e%22%20opacity%3D%22.3%22%20transform%3D%22rotate%2810%2030%2014%29%22/%3E%3Crect%20x%3D%2212%22%20y%3D%2226%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%2326251e%22%20opacity%3D%22.55%22%20transform%3D%22rotate%28-6%2018%2032%29%22/%3E%3Crect%20x%3D%2240%22%20y%3D%2212%22%20width%3D%2214%22%20height%3D%2240%22%20rx%3D%222%22%20fill%3D%22%2326251e%22/%3E%3Crect%20x%3D%2240%22%20y%3D%2212%22%20width%3D%2214%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23f54e00%22/%3E%3Cpath%20d%3D%22M24%2046h10m-4-4%204%204-4%204%22%20stroke%3D%22%2326251e%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E'


def popup_demo(skills):
    want = ["ba-toolkit:prd", "product-management:write-spec", "ba-toolkit:prd-epic"]
    by_id = {s["id"]: s for s in skills}
    picks = [by_id[i] for i in want if i in by_id] or skills[:3]
    return "".join(f'<div class="opt"><span class="radio"></span><div><b>{html.escape(s["id"])}</b> '
                   f'<span>&middot; {html.escape(s["what"][:90])}</span></div></div>' for s in picks[:3])


def write_page(skills, out, plugins=(), usage=None):
    """Write the skills and plugins to `out` (creating its folder): JSON for the StackBook website, or the HTML page if `out` ends in .html."""
    out = os.path.expanduser(out)
    if os.path.dirname(out):
        os.makedirs(os.path.dirname(out), exist_ok=True)
    if not out.lower().endswith((".html", ".htm")):
        with open(out, "w", encoding="utf-8") as f:
            json.dump({"version": 2, "skills": skills, "plugins": list(plugins), **({"usage": usage} if usage else {})}, f, ensure_ascii=False)
        return
    data = json.dumps(skills).replace("</", "<\\/")
    with open(out, "w", encoding="utf-8") as f:
        tpl = os.path.join(os.path.dirname(os.path.abspath(__file__)), "template.html")
        if os.path.exists(tpl):  # the full StackBook UI; the built-in page below is the fallback
            with open(tpl, encoding="utf-8") as t:
                f.write(t.read().replace("__DATA__", data, 1))
        else:
            f.write(PAGE.replace("__LOGO__", LOGO).replace("__POPUP__", popup_demo(skills)).replace("__DATA__", data))


WEB = "https://phatnguyen16.github.io/stackbook/"


def open_in_web(json_path):
    """Open the StackBook site with this skill list already loaded.

    The list rides in the URL fragment (gzip + base64url), which browsers never send to the server.
    A tiny local page does the redirect, so the long URL never goes through the command line."""
    import base64, gzip
    with open(json_path, "rb") as f:
        url = WEB + "#sb=" + base64.urlsafe_b64encode(gzip.compress(f.read(), 9)).decode()
    page = os.path.join(os.path.dirname(os.path.abspath(json_path)), "open.html")
    with open(page, "w", encoding="utf-8") as f:
        f.write('<!DOCTYPE html><meta charset="utf-8"><title>StackBook</title><script>location.replace('
                + json.dumps(url) + ")</script>")
    webbrowser.open("file://" + page)
    return url


DEFAULT_ROOTS = [  # personal + project skill folders of the common agents (Agent Skills / SKILL.md standard)
    "~/.claude/skills", "~/.claude/plugins", "~/.codex/skills", "~/.codex/plugins", "~/.agents/skills",
    "~/.config/agents/skills", "~/.gemini/skills", "~/.gemini/extensions", "~/.copilot/skills",
    "~/.cursor/skills", "~/.codeium/windsurf/skills", "~/.cline/skills", "~/.config/opencode/skills",
    "~/.kiro/skills", "~/.kilocode/skills", "~/.factory/skills", "~/.junie/skills", "~/.openhands/skills",
    "~/.config/crush/skills", "/mnt/skills/public", "/mnt/skills/user",  # the last two: chats on claude.ai
    ".claude/skills", ".agents/skills", ".codex/skills", ".github/skills", ".gemini/skills", ".cursor/skills",
    ".windsurf/skills", ".cline/skills", ".opencode/skills", ".kiro/skills",
]

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Build StackBook, a handbook of every AI skill you have installed.")
    ap.add_argument("roots", nargs="*", help="folders to scan (default: the usual Claude Code / Codex skill folders)")
    ap.add_argument("-o", "--out", default="stackbook.json", help="stackbook.json (default, for the StackBook website) or a .html page")
    ap.add_argument("--no-open", action="store_true", help="don't open the page in the browser")
    a = ap.parse_args()
    roots = a.roots or [r for r in DEFAULT_ROOTS if os.path.isdir(os.path.expanduser(r))]
    print("Scanning:", ", ".join(roots) or "nothing found")
    skills = collect(roots)
    if not skills:
        raise SystemExit("No SKILL.md files found. Pass the folder that holds your skills, e.g. python3 stackbook.py ~/my-skills")
    assert all(s["id"] and s["what"] for s in skills), "every skill needs an id and a summary"
    plugins = collect_plugins(roots)
    usage = read_usage(skills, plugins)
    write_page(skills, a.out, plugins, usage)
    jobs = {}
    for s in skills:
        jobs[s["job"]] = jobs.get(s["job"], 0) + 1
    top = ", ".join(f"{j} {n}" for j, n in sorted(jobs.items(), key=lambda x: -x[1])[:3])
    single = sum(1 for s in skills if s["plugin"] == "personal")
    has = lambda k: sum(1 for p in plugins if p[k])
    print(f"{len(plugins)} plugins ({has('commands')} with commands, {has('hooks')} with hooks, {has('mcp')} with MCP), {single} single skills.")
    print(f"{len(skills)} skills in total, {sum(1 for s in skills if s['overlaps'])} with look-alikes. Biggest jobs: {top} -> {a.out}")
    if usage:
        print(f"{sum(1 for n, _ in usage['skills'].values() if not n)} of {len(usage['skills'])} skills have no recorded use in Claude Code.")
    if not a.no_open:
        out = os.path.abspath(os.path.expanduser(a.out))
        if out.lower().endswith((".html", ".htm")):
            webbrowser.open("file://" + out)
        else:
            open_in_web(out)
