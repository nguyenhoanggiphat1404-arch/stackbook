"""Build docs/vnlogos-index.json, the search list behind the vnlogos Anatomy page.

Takes a clone of github.com/RinNguyens/vnlogos. Only names and file paths are stored: the pictures load from the
project's own npm package on jsDelivr, pinned to the same version. Usage:
    python3 scripts/build_vnlogos.py path/to/vnlogos
"""
import json
import sys
from pathlib import Path
from unicodedata import normalize

out = Path(__file__).resolve().parents[1] / "docs" / "vnlogos-index.json"


def main(repo):
    load = lambda name: json.loads(normalize("NFC", (repo / "data" / name).read_text(encoding="utf-8")))
    tech = load("tech.json")
    names = {c["slug"]: c["name"] for c in tech["categories"]}
    join = lambda *words: " ".join(w for w in words if w)
    rows = {
        "banks": [(x["id"], x["name"], x["fullName"], join(*x["aliases"]), ["svg", "png"]) for x in load("banks.json")],
        "brands": [(x["id"], x["name"], "", join(x["category"], *x["aliases"]), ["png", "svg"]) for x in load("brands.json")],
        "dishes": [(x["id"], x["name"], x["place"], x["english"], ["svg"]) for x in load("dishes.json")],
        "lines": [(x["id"], x["name"], x.get("oldProvince") or x.get("provinceName") or "", join(x.get("place"), x.get("provinceName")), ["svg"]) for x in load("lines.json")],
        "tech": [(x["id"], x["name"], names[x["categories"][0]], join(*x["aliases"]), ["svg"]) for x in tech["logos"]],
    }
    index = {"version": json.loads((repo / "package.json").read_text())["version"], "kinds": {}}
    for kind, items in rows.items():
        index["kinds"][kind] = found = []
        for id_, name, place, extra, exts in items:
            ext = next((e for e in exts if (repo / "logos" / kind / f"{id_}.{e}").exists()), None)
            if ext:
                found.append([id_, name, place, extra, ext])
    out.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print({k: len(v) for k, v in index["kinds"].items()}, out.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
