"""Build docs/catalog-github.json: the most-installed GitHub skills, read straight from their repos.

Input is a skills.sh leaderboard export (a JSON list of {source, skill_id, installs, is_official}).
Each GitHub repo is cloned shallowly (SKILL.md files only), so names and descriptions come from
the skills themselves. --picks adds community-recommended skills (Facebook AI groups, curated
lists) with a Vietnamese description and a note on where they were recommended. --official adds
the skills Anthropic, OpenAI and Google keep inside their plugin repos. Usage:
    python3 scripts/build_catalog.py scripts/data/skills-sh-leaderboard.json \
        --picks scripts/data/community-picks.json --official scripts/data/official-skills.json -o docs/catalog-github.json
"""
import argparse, json, os, re, subprocess, sys, tempfile, time

GENERIC_REPO_NAMES = {"skills", "agent-skills", "cli", "ai", "agents", "plugins"}
GITHUB_REPO = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")
# A light static check, not a security scan: flags patterns worth a human look.
RISKY = re.compile(r"curl[^\n|]*\|\s*(ba)?sh|wget[^\n|]*\|\s*(ba)?sh|rm\s+-rf\s+[/~]|base64\s+(-d|--decode)|"
                   r"ignore (all )?previous instructions|eval\s*\(\s*atob", re.I)


def frontmatter(text):
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    meta = {}
    if not m:
        return meta
    lines, key = m.group(1).splitlines(), None
    for line in lines:
        kv = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if kv:
            key, val = kv.group(1).lower(), kv.group(2).strip()
            meta[key] = "" if val in ("|", ">", "|-", ">-") else val.strip("\"'")
        elif key and line.startswith((" ", "\t")):
            meta[key] = (meta[key] + " " + line.strip()).strip()
    return meta


def clone(repo, dest):
    url = f"https://github.com/{repo}.git"
    cmds = [["git", "clone", "-q", "--depth", "1", "--filter=blob:none", "--sparse", url, dest],
            ["git", "-C", dest, "sparse-checkout", "set", "--no-cone", "**/SKILL.md", "SKILL.md", "**/*.sh", "**/*.py"]]
    for c in cmds:
        if subprocess.run(c, capture_output=True, timeout=180).returncode:
            return False
    return True


def read_skill(root, files):
    """(frontmatter, flagged) of one skill folder."""
    with open(os.path.join(root, "SKILL.md"), encoding="utf-8", errors="replace") as f:
        text = f.read()
    extra = ""
    for name in files:
        if name.endswith((".sh", ".py")) and os.path.isfile(os.path.join(root, name)):
            with open(os.path.join(root, name), encoding="utf-8", errors="replace") as f:
                extra += f.read()[:200000]
    return frontmatter(text), bool(RISKY.search(text + extra))


def read_repo(path):
    """Map skill folder name and frontmatter name -> (meta, flagged)."""
    found = {}
    for root, dirs, files in os.walk(path):
        dirs[:] = [d for d in dirs if d not in (".git", "tests", "test", "fixtures", "__fixtures__")]
        if "SKILL.md" not in files:
            continue
        entry = read_skill(root, files)
        meta = entry[0]
        for key in (os.path.basename(root), meta.get("name", "")):
            if key:
                found.setdefault(key.lower(), entry)
    return found


def settle_sources(skills):
    """Point renamed repos at their new address and note the product's main repo. The path stays: links and Anatomy use it as the id."""
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "repo-sources.json"), encoding="utf-8") as f:
        sources = json.load(f)
    for s in skills:
        old, new = s["repo"], sources["renamed"].get(s["repo"])
        if new:
            s["repo"] = new
            for key in ("install", "url", "description"):
                s[key] = s[key].replace(old, new)
        if s["repo"] in sources["home"]:
            s["home"] = sources["home"][s["repo"]]
    return skills


def apply_fixes(skills, removed, fix, jobs):
    """Keep what was checked by hand: skills that were fake, broken or copied stay out, wrong fields stay right, groups stay set."""
    kept = [s for s in skills if "gh:" + s["path"] not in removed]
    for s in kept:
        if s["path"] in jobs:
            s.setdefault("job", jobs[s["path"]])
        s.update(fix.get(s["path"], {}))
    return kept


def add_official(skills, wanted, folder_of):
    """Add the skills big companies keep deep inside their plugin repos, each read from its own file."""
    have = {s["path"].lower() for s in skills}
    for w in wanted:
        repo = w["repo"]
        file = os.path.join(folder_of(repo), w["file"])
        if not os.path.isfile(file):
            continue
        folder = os.path.dirname(file)
        meta, flagged = read_skill(folder, os.listdir(folder))
        real = meta.get("name") or os.path.basename(folder)
        name = w.get("name") or real
        path = f"{repo}/{name}"
        if path.lower() in have or not meta.get("description"):
            continue
        have.add(path.lower())
        # The skills CLI stops at the first skills folder it knows, so some repos need the deep search.
        deep = " --full-depth" if w.get("fullDepth") else ""
        skills.append({"path": path, "name": name, "repo": repo,
                       "description": re.sub(r"\s+", " ", meta["description"]).strip()[:400],
                       "installs": 0, "official": True, "scan": "review" if flagged else "unscanned",
                       "install": f"npx skills add https://github.com/{repo}{deep} --skill {real}",
                       "url": f"https://github.com/{repo}", "whatVi": w.get("whatVi", "")})


def app_entry(p):
    return {"path": p["repo"], "name": p["repo"].split("/")[1], "repo": p["repo"], "app": True,
            "description": p["description"], "installs": 0, "official": False, "scan": "unscanned",
            "install": "", "url": f"https://github.com/{p['repo']}",
            "whatVi": p.get("whatVi", ""), "useVi": p.get("useVi", ""), "note": p.get("note", ""), "pick": True}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("leaderboard")
    ap.add_argument("--picks", help="JSON list of {repo, skill|null, whatVi, useVi, note}")
    ap.add_argument("--official", help="JSON list of {repo, file, whatVi, name?, fullDepth?}")
    ap.add_argument("-o", "--out", default="docs/catalog-github.json")
    a = ap.parse_args()
    items = json.load(open(a.leaderboard, encoding="utf-8"))
    picks = json.load(open(a.picks, encoding="utf-8")) if a.picks else []
    official = json.load(open(a.official, encoding="utf-8")) if a.official else []
    repos = sorted({w["repo"] for w in official} | {i["source"] for i in items if GITHUB_REPO.match(i["source"])} |
                   {p["repo"] for p in picks if GITHUB_REPO.match(p["repo"])})
    skills, seen = [], set()
    with tempfile.TemporaryDirectory() as tmp:
        cache = {}
        for repo in repos:
            dest = os.path.join(tmp, repo.replace("/", "__"))
            cache[repo] = read_repo(dest) if clone(repo, dest) else {}
            print(f"{repo}: {len(cache[repo])} skill names", file=sys.stderr)
        for i in sorted(items, key=lambda x: -x.get("installs", 0)):
            repo, sid = i["source"], i["skill_id"]
            hit = cache.get(repo, {}).get(sid.lower())
            if not hit or not hit[0].get("description"):
                continue
            meta, flagged = hit
            name = meta.get("name") or sid
            if name.lower() in seen:  # forks and mirrors repeat the same skill; keep the most installed
                continue
            seen.add(name.lower())
            desc = re.sub(r"\s+", " ", meta["description"]).strip()[:400]
            skills.append({
                "path": f"{repo}/{sid}", "name": name, "repo": repo, "description": desc,
                "installs": i.get("installs", 0), "official": bool(i.get("is_official")),
                "scan": "review" if flagged else "unscanned",
                "install": f"npx skills add https://github.com/{repo} --skill {sid}",
                "url": f"https://github.com/{repo}",
            })
        by_name = {x["name"].lower(): x for x in skills}
        def resolves(p):
            found = cache.get(p["repo"], {})
            return bool(p.get("skill")) and p["skill"].lower() in found
        for p in sorted(picks, key=lambda p: not resolves(p)):  # single skills before whole-repo bundles
            repo, found = p["repo"], cache.get(p["repo"], {})
            if p.get("app"):  # an app, not a skill: no SKILL.md, the web links to its releases page
                skills.append(app_entry(p))
                continue
            if not found:
                continue
            want = (p.get("skill") or "").lower()
            hit = found.get(want) if want else None
            if not hit and not want and len({id(v) for v in found.values()}) == 1:
                hit = next(iter(found.values()))
            extra = {"whatVi": p.get("whatVi", ""), "useVi": p.get("useVi", ""), "note": p.get("note", ""), "pick": True}
            if hit:
                meta, flagged = hit
                name = meta.get("name") or want
                if name.lower() in by_name:  # already listed: add the community note and Vietnamese text
                    by_name[name.lower()].update(extra)
                    continue
                entry = {"path": f"{repo}/{want or name}", "name": name, "repo": repo,
                         "description": re.sub(r"\s+", " ", p.get("description") or meta.get("description", "")).strip()[:400],
                         "installs": 0, "official": False, "scan": "review" if flagged else "unscanned",
                         "install": f"npx skills add https://github.com/{repo} --skill {want or name}",
                         "url": f"https://github.com/{repo}"}
            else:  # a bundle (or a skill we couldn't find by name): install the whole repo
                if any(x["repo"] == repo for x in skills):  # that repo's skills are listed one by one already
                    continue
                name = repo.split("/")[1]
                if name.lower() in GENERIC_REPO_NAMES:
                    name = repo
                if name.lower() in by_name:
                    by_name[name.lower()].update(extra)
                    continue
                uniq = {id(v): v for v in found.values()}
                n = len(uniq)
                flagged = any(v[1] for v in uniq.values())
                if n == 1:  # one skill under a repo-level name: describe it by that skill
                    desc = next(iter(uniq.values()))[0].get("description", "")
                else:
                    desc = f"Bundle of {n} skills from {repo}."
                entry = {"path": repo, "name": name, "repo": repo, "bundle": n if n > 1 else 0,
                         "description": re.sub(r"\s+", " ", desc).strip()[:400], "installs": 0, "official": False,
                         "scan": "review" if flagged else "unscanned",
                         "install": f"npx skills add https://github.com/{repo}", "url": f"https://github.com/{repo}"}
            entry.update(extra)
            if p.get("tags"):  # words people search for that the name does not contain
                entry["tags"] = p["tags"]
            if p.get("job"):  # the web guesses the job from the words; this settles a wrong guess
                entry["job"] = p["job"]
            skills.append(entry)
            by_name[entry["name"].lower()] = entry
        add_official(skills, official, lambda repo: os.path.join(tmp, repo.replace("/", "__")))
    settle_sources(skills)
    data = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
    with open(os.path.join(data, "removed-skills.json"), encoding="utf-8") as f:
        removed = json.load(f)
    with open(os.path.join(data, "repo-sources.json"), encoding="utf-8") as f:
        fix = json.load(f)["fix"]
    jobs = {}
    if os.path.exists(a.out):  # groups set by hand live in the last catalogue
        with open(a.out, encoding="utf-8") as f:
            jobs = {s["path"]: s["job"] for s in json.load(f)["skills"] if "job" in s}
    skills = apply_fixes(skills, removed, fix, jobs)
    out = {"generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "source": "skills.sh all-time leaderboard + GitHub",
           "count": len(skills), "skills": skills}
    os.makedirs(os.path.dirname(a.out) or ".", exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=0)
    print(f"{len(skills)} skills from {len(repos)} repos -> {a.out}")


if __name__ == "__main__":
    main()
