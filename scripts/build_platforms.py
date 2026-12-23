"""Write every platform's copy of the StackBook rule and manifest from one source.

Source: rules/AGENTS.md (the always-on popup rule) + META below.
Run after editing either:  python3 scripts/build_platforms.py
Check (CI / tests):        python3 scripts/build_platforms.py --check
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
META = {
    "name": "stackbook",
    "version": "0.2.7",
    "description": "See what's inside your AI stack: a handbook of every installed skill and plugin, and a popup that offers the 3 best skills for each task.",
    "author": {"name": "Phat Nguyen", "url": "https://github.com/nguyenhoanggiphat1404-arch"},
    "repo": "https://github.com/nguyenhoanggiphat1404-arch/stackbook",
}
SHORT = "Find the right skill without remembering it"


def j(obj):
    return json.dumps(obj, indent=2, ensure_ascii=False) + "\n"


def outputs():
    rule = open(os.path.join(ROOT, "rules", "AGENTS.md"), encoding="utf-8").read()
    title = rule.splitlines()[0].lstrip("# ").strip()
    m = {k: META[k] for k in ("name", "version", "description", "author")}
    m.update(homepage=META["repo"], repository=META["repo"], license="MIT")
    market = {"name": META["name"], "owner": META["author"], "plugins": [
        {"name": META["name"], "description": META["description"], "source": "./", "category": "productivity"}]}
    return {
        # rule files, one per agent that reads a rules folder
        "AGENTS.md": rule,
        ".agents/rules/stackbook.md": rule,
        ".clinerules/stackbook.md": rule,
        ".windsurf/rules/stackbook.md": rule,
        ".qoder/rules/stackbook.md": rule,
        ".github/copilot-instructions.md": rule,
        ".cursor/rules/stackbook.mdc": f"---\ndescription: {title}. Offer the 3 best installed skills before a new task.\nglobs:\nalwaysApply: true\n---\n\n{rule}",
        ".kiro/steering/stackbook.md": f"---\ntitle: {title}\ninclusion: always\n---\n\n{rule}",
        # plugin manifests
        ".github/plugin/plugin.json": j({**m, "skills": "skills/"}),
        ".github/plugin/marketplace.json": j(market),
        ".devin-plugin/plugin.json": j(m),
        ".qoder-plugin/plugin.json": j({**m, "skills": "./skills/", "rules": "./.qoder/rules/"}),
        ".kimi-plugin/plugin.json": j({"name": META["name"], "description": META["description"], "author": META["author"],
                                       "homepage": META["repo"], "license": "MIT",
                                       "interface": {"displayName": "StackBook", "shortDescription": SHORT},
                                       "skills": "./skills/", "systemPromptPath": "./AGENTS.md"}),
        ".grok-plugin/marketplace.json": j({**market, "plugins": [{**market["plugins"][0], "source": "./skills"}]}),
    }


def main():
    check = "--check" in sys.argv
    stale = []
    for rel, text in outputs().items():
        path = os.path.join(ROOT, rel)
        old = open(path, encoding="utf-8").read() if os.path.exists(path) else None
        if old == text:
            continue
        stale.append(rel)
        if not check:
            os.makedirs(os.path.dirname(path) or ROOT, exist_ok=True)
            with open(path, "w", encoding="utf-8", newline="\n") as f:
                f.write(text)
    if check and stale:
        sys.exit("Out of date, run scripts/build_platforms.py: " + ", ".join(stale))
    print(("checked " if check else "wrote ") + f"{len(outputs())} files" + (f", updated {len(stale)}" if stale and not check else ""))


if __name__ == "__main__":
    main()
