"""Refresh public GitHub star counts for Community without exposing a token to browsers.

Each run also saves a dated snapshot in scripts/data/star-history.json. The website's "hot this week"
order compares now with the snapshot closest to seven days ago, so run this every 5 days or so.
"""
import concurrent.futures
import datetime
import json
import re
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
docs = root / "docs"
target = docs / "repo-stars.json"
history_file = root / "scripts" / "data" / "star-history.json"
WEEK = datetime.timedelta(days=7)


def fetch(repo):
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo):
        return
    for url, key in [("https://github.com/", "stargazerCount"), ("https://api.github.com/repos/", "stargazers_count")]:
        response = subprocess.run(["curl", "-fsSL", "--compressed", "--max-time", "18", url + repo], capture_output=True)
        match = re.search(r'"' + key + r'"\s*:\s*(\d+)', response.stdout.decode(errors="replace"))
        if not response.returncode and match:
            return int(match[1])


def weekly(now, stars, history):
    """Stars gained per week, measured per repo from its snapshot closest to 7 days ago (5 to 10 days old).

    Windows differ a little between repos, so every gain is scaled to 7 days. Repos without a usable snapshot are left out.
    """
    gains = {}
    for repo, count in stars.items():
        ages = [(now - datetime.datetime.fromisoformat(s["at"]), s["stars"][repo]) for s in history if repo in s["stars"]]
        ages = [x for x in ages if datetime.timedelta(days=5) <= x[0] <= datetime.timedelta(days=10)]
        if ages:
            age, before = min(ages, key=lambda x: abs(x[0] - WEEK))
            gains[repo] = max(0, round((count - before) * (WEEK / age)))
    return gains


def main():
    repos = {s["repo"].lower() for s in json.loads((docs / "catalog-github.json").read_text(encoding="utf-8"))["skills"]}
    repos.update(["ayghri/i-have-adhd", "uditakhourii/adhd"])
    stars = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        jobs = {pool.submit(fetch, repo): repo for repo in sorted(repos)}
        for job in concurrent.futures.as_completed(jobs):
            count = job.result()
            if count is not None:
                stars[jobs[job]] = count
            else:
                print("Unavailable:", jobs[job])
    if len(stars) < len(repos) * .9:
        raise SystemExit("Incomplete refresh, keeping previous snapshot")
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7)))
    history = json.loads(history_file.read_text()) if history_file.exists() else []
    week = weekly(now, stars, history)
    # One snapshot a day is enough; anything past 10 days can no longer be a baseline.
    age = lambda snap: now - datetime.datetime.fromisoformat(snap["at"])
    history = [s for s in history if datetime.timedelta(hours=12) < age(s) <= datetime.timedelta(days=10)]
    history.append({"at": now.isoformat(), "stars": dict(stars)})
    previous = json.loads(target.read_text())["stars"] if target.exists() else {}
    missing = repos.difference(stars)
    for repo in missing:
        if repo in previous:
            stars[repo] = previous[repo]
    data = {"updatedAt": now.isoformat(), "stars": stars, "unavailable": sorted(missing), "weekGain": week}
    target.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n")
    history_file.write_text(json.dumps(history, indent=1, sort_keys=True) + "\n")
    print(len(repos) - len(missing), "of", len(repos), "updated;", len(week), "with a weekly gain")


if __name__ == "__main__":
    main()
