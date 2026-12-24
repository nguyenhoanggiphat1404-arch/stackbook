"""Find agent-skill repos rising fast on GitHub that StackBook does not list yet, for Community's weekly board.

Writes docs/trending.json (links only: nothing here has been reviewed, so it never carries an install command).
New repos count from their creation day. Older ones need a snapshot from an earlier weekly run before they can rank.
"""
import datetime
import json
import subprocess
import time
import urllib.parse

import update_repo_stars as stars

target = stars.docs / "trending.json"
history_file = stars.root / "scripts" / "data" / "trending-history.json"
TOPICS = ["claude-skills", "agent-skills", "claude-code-skills", "claude-code"]
NEW = datetime.timedelta(days=30)
SHOW = 10
# Repos to keep off the board by hand, lowercase. lowb: price tracker for resold AI accounts.
SKIP = {"xuliang2024/lowb"}


def api(path):
    header = f"Authorization: Bearer {stars.TOKEN}\n".encode() if stars.TOKEN else b""
    done = subprocess.run(["curl", "-fsSL", "--max-time", "25", "-H", "@-", "https://api.github.com/" + path], input=header, capture_output=True)
    return json.loads(done.stdout) if not done.returncode else None


def rank(now, found, history):
    """[(gain, repo, sinceCreation)], biggest first. Under a week old, every star was gained this week, so nothing is scaled up."""
    gains = stars.weekly(now, {name: r["stargazers_count"] for name, r in found.items()}, history)
    rows = []
    for name, r in found.items():
        age = now - datetime.datetime.fromisoformat(r["created_at"].replace("Z", "+00:00"))
        if name in gains:
            rows.append((gains[name], name, False))
        elif age <= NEW:
            rows.append((round(r["stargazers_count"] * min(1, stars.WEEK / age)), name, True))
    return sorted(rows, key=lambda x: (-x[0], x[1]))


def has_skill(repo, branch):
    tree = api(f"repos/{repo}/git/trees/{urllib.parse.quote(branch, safe='')}?recursive=1")
    return bool(tree) and any(f["path"].split("/")[-1] == "SKILL.md" for f in tree["tree"])


def main():
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7)))
    skills = json.loads((stars.docs / "catalog-github.json").read_text(encoding="utf-8"))["skills"]
    listed = {r.lower() for s in skills for r in (s["repo"], s.get("home")) if r}
    found = {}
    for topic in TOPICS:
        for extra in ["", f" created:>{(now - NEW).date()}"]:
            query = urllib.parse.quote(f"topic:{topic} archived:false{extra}")
            path = f"search/repositories?q={query}&sort=stars&per_page=50"
            page = api(path)
            if page is None:  # without a token GitHub allows 10 searches a minute: wait it out once
                time.sleep(61)
                page = api(path)
            if page is None:
                raise SystemExit("GitHub search failed, keeping previous board")
            found.update({r["full_name"].lower(): r for r in page["items"]})
    history = json.loads(history_file.read_text()) if history_file.exists() else []
    board = []
    for gain, name, new in rank(now, {n: r for n, r in found.items() if n not in listed | SKIP}, history):
        r = found[name]
        if gain > 0 and has_skill(r["full_name"], r["default_branch"]):
            board.append({"repo": r["full_name"], "stars": r["stargazers_count"], "gain": gain, "sinceCreation": new,
                          "created": r["created_at"][:10], "about": " ".join((r["description"] or "").split())[:160]})
        if len(board) == SHOW:
            break
    if len(board) < SHOW:
        raise SystemExit(f"Only {len(board)} repos found, keeping previous board")
    age = lambda snap: now - datetime.datetime.fromisoformat(snap["at"])
    history = [s for s in history if datetime.timedelta(hours=12) < age(s) <= stars.OLDEST]
    history.append({"at": now.isoformat(), "stars": {n: r["stargazers_count"] for n, r in found.items()}})
    target.write_text(json.dumps({"updatedAt": now.isoformat(), "repos": board}, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    history_file.write_text(json.dumps(history, indent=1, sort_keys=True) + "\n")
    print(len(found), "repos checked;", len(board), "on the board")


if __name__ == "__main__":
    main()
