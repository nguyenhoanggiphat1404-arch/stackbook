"""Build docs/mods.json, the Mods tab in Community.

Install counts, authors and commands come from the public catalogue of davila7/claude-code-templates (aitmpl.com).
The seven mods under builtin/ ship inside Claude Code: github.com/anthropics/claude-code/tree/main/mods.
Our own words and icons are in scripts/data/mods-text.json. A mod without an entry there is left out and named below.
"""
import datetime
import json
import re
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
SOURCE = "https://raw.githubusercontent.com/davila7/claude-code-templates/main/dashboard/public/api/v1/catalog/mods.json"
INSTALL = re.compile(r"npx claude-code-templates@latest --mod [a-z0-9-]+/[a-z0-9-]+")
BUILTIN = "https://github.com/anthropics/claude-code/tree/main/mods/"


def build(catalog, text):
    found = {c["path"]: c for c in catalog}
    mods, gone = [], []
    for key, own in text.items():
        group, name = key.split("/")
        mod = {"id": key, "group": group, "name": name, **own}
        if group == "builtin":
            mod |= {"author": "Anthropic", "url": BUILTIN + name}
        elif key not in found:
            gone.append(key)
            continue
        else:
            c = found[key]
            command = c["install"]["command"]
            # Copied into a terminal by readers, so only this exact shape is published.
            if not INSTALL.fullmatch(command) or not command.endswith(" " + key):
                raise ValueError(f"unexpected install command for {key}: {command}")
            mod |= {"author": c["author"], "about": c["description"], "installs": c["downloads"], "install": command,
                    "url": "https://github.com/davila7/claude-code-templates/tree/main/cli-tool/components/mods/" + key}
        mods.append(mod)
    mods.sort(key=lambda m: (-m.get("installs", -1), m["name"]))
    return mods, gone, sorted(set(found) - set(text))


def main():
    raw = subprocess.run(["curl", "-fsSL", "--max-time", "30", SOURCE], capture_output=True, check=True).stdout
    text = json.loads((root / "scripts/data/mods-text.json").read_text(encoding="utf-8"))
    mods, gone, new = build(json.loads(raw)["components"], text)
    if len(mods) < len(text) / 2:
        raise SystemExit(f"only {len(mods)} of {len(text)} mods found, so docs/mods.json was left alone")
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).date().isoformat()
    out = json.dumps({"updatedAt": today, "mods": mods}, ensure_ascii=False, indent=1) + "\n"
    (root / "docs/mods.json").write_text(out, encoding="utf-8")
    print(f"{len(mods)} mods. No longer in the catalogue: {gone or 'none'}. New, still without our text: {new or 'none'}")


if __name__ == "__main__":
    main()
