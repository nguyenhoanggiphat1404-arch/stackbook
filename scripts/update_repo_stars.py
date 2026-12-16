"""Refresh public GitHub star counts for Community without exposing a token to browsers."""
import concurrent.futures
import datetime
import json
import re
import subprocess
from pathlib import Path

docs = Path(__file__).resolve().parents[1] / "docs"
target = docs / "repo-stars.json"
repos = {s["repo"].lower() for s in json.loads((docs / "catalog-github.json").read_text())["skills"]}
repos.update(["ayghri/i-have-adhd", "uditakhourii/adhd"])

def fetch(repo):
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo):
        return
    for url, key in [("https://github.com/", "stargazerCount"), ("https://api.github.com/repos/", "stargazers_count")]:
        response = subprocess.run(["curl", "-fsSL", "--compressed", "--max-time", "18", url + repo], capture_output=True)
        match = re.search(r'"' + key + r'"\s*:\s*(\d+)', response.stdout.decode(errors="replace"))
        if not response.returncode and match:
            return int(match[1])

if __name__ == "__main__":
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
    data = {"updatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(), "stars": stars}
    target.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n")
    print(len(stars), "of", len(repos))
