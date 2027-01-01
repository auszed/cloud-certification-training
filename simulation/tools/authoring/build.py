"""Compile .pj sources, fix and check their layout in an isolated Chrome (no server), and write .js files beside them.

Usage: uv run --no-project --with playwright build.py <cert> <file.pj>... [--shot scene] [--fix]
--fix moves callouts that the layout check rejects.
"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

import callouts
import pj
from site_page import open_page

sys.path.insert(0, str(pj.SITE / "tools"))
import validate  # noqa: E402

def lint(p, ctx):
    """The site validator's own project rules, plus text lengths, counts and unused blocks."""
    validate.errors.clear()
    validate.check_project(p, ctx, set())
    used = {n for f in p["flows"] for n in f["path"]}
    out = [e.removeprefix("ERROR ") for e in validate.errors]
    out += [f"node {n['id']} is in no flow" for n in p["nodes"] if n["id"] not in used]
    for z in p["zones"]:
        if not any(z["from"][0] <= n["at"][0] <= z["to"][0] and z["from"][1] <= n["at"][1] <= z["to"][1] for n in p["nodes"]):
            out.append(f"zone {z['id']} surrounds no node")
    for s in p["scenes"]:
        words = len(s["caption"].split())
        if not 35 <= words <= 85:
            out.append(f"scene {s['kind']}: {words} words (35-85)")
    if not 6 <= len(p["cheat"]) <= 8 or len(p["refs"]) < 3 or not 7 <= len(p["nodes"]) <= 11:
        out.append(f"cheat {len(p['cheat'])} (6-8), refs {len(p['refs'])} (3+), nodes {len(p['nodes'])} (7-11)")
    return out


def context(cert, icons):
    """What check_project needs to know about a certification."""
    g = json.loads(pj.db().execute("SELECT json FROM guides WHERE cert=?", (cert,)).fetchone()[0])
    skills = {s["id"]: {"domain": d["id"]} for d in g["domains"] for t in d["tasks"] for s in t["skills"]}
    library = {i for (i,) in pj.db().execute("SELECT id FROM items WHERE kind='library'")}
    return {"tracks": g["tracks"], "skills": skills, "library": library, "icons": icons, "docs": validate.DOCS[pj.cloud(cert)]}


def main():
    args = sys.argv[1:]
    shot = 0
    if "--shot" in args:
        i = args.index("--shot")
        shot = int(args[i + 1])
        del args[i:i + 2]
    fix = "--fix" in args
    args = [a for a in args if a != "--fix"]
    cert, files = args[0], args[1:]
    js = (Path(__file__).parent / "layout.js").read_text(encoding="utf-8")
    failed = 0
    with sync_playwright() as pw:
        page = open_page(pw, cert)
        ctx = context(cert, set(page.evaluate("Object.keys(App.productIcons)")))
        for f in files:
            for line in callouts.move(page, js, Path(f), cert) if fix else []:
                print(f"  {Path(f).stem} {line}")
            p = pj.parse(f, cert)
            problems = lint(p, ctx)
            if not validate.errors:
                r = page.evaluate(js, p)
                p, problems = r["project"], problems + r["problems"]
                if shot:
                    page.evaluate("([p, n]) => { const v = document.querySelector('#view'); v.replaceChildren(); App.projectPage(v, p, n); }", [p, shot])
                    page.wait_for_timeout(400)
                    page.screenshot(path=str(Path(f).with_suffix(".png")))
            Path(f).with_suffix(".js").write_text("addProjects([\n" + json.dumps(p, indent=1) + "\n]);\n", encoding="utf-8")
            failed += bool(problems)
            print(p["id"], "clean" if not problems else "\n  " + "\n  ".join(problems))
    sys.exit(1 if failed else 0)


main()
