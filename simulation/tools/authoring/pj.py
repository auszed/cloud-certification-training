"""Compile compact project sources (.pj) into project dicts. See GUIDE.md for the format."""
import json
import re
import sqlite3
from pathlib import Path

SITE = Path(__file__).resolve().parents[2]
KINDS = ["scenario", "what", "how", "action", "features", "when", "recap"]
COLS = [-1.6, 2.8, 7.2, 11.6, 15.6]
ROWS = {"a": 0, "b": -4.2, "c": 4.0}
CHIPS = ["Service model", "Scaling", "You pay for", "You manage"]
# Start of the documentation links of each cloud; sources only name the rest of the path.
DOCS = {"aws": "https://docs.aws.amazon.com/", "azure": "https://learn.microsoft.com/en-us/",
        "gcp": "https://docs.cloud.google.com/", "databricks": "https://docs.databricks.com/aws/en/"}
# Other documentation sites, written as "github:en/x" or "spark:sql-programming-guide.html".
SITES = {"github": "https://docs.github.com/", "spark": "https://spark.apache.org/docs/latest/", "mlflow": "https://mlflow.org/docs/latest/"}


def link(docs, path):
    """Address of a docs path, which may start with the name of another site."""
    site, _, rest = path.partition(":")
    return SITES[site] + rest if site in SITES else docs + path


LEVEL = {**{f"dbx-{c}-associate": ("Associate", 12) for c in ("data-engineer", "data-analyst", "apache-spark-developer", "machine-learning", "genai-engineer", "context-engineer")},
         "dbx-data-engineer-professional": ("Professional", 14), "dbx-machine-learning-professional": ("Professional", 14),
         "ai-business-strategist": ("Business", 10), "data-engineer-associate": ("Associate", 12), "security-specialty": ("Specialty", 14),
         "az-305": ("Expert", 14), "az-900": ("Fundamentals", 10), "az-104": ("Associate", 12),
         "sc-900": ("Fundamentals", 10), "dp-900": ("Fundamentals", 10), "ai-901": ("Fundamentals", 10), "ab-731": ("Business", 10),
         "az-140": ("Specialty", 14), "az-120": ("Specialty", 14), "dp-420": ("Associate", 12),
         "sc-100": ("Expert", 14), "az-401": ("Expert", 14), "ai-500": ("Expert", 14),
         "az-700": ("Associate", 12), "sc-300": ("Associate", 12), "sc-200": ("Associate", 12), "sc-500": ("Associate", 12),
         "dp-300": ("Associate", 12), "dp-800": ("Associate", 12), "dp-700": ("Associate", 12), "dp-600": ("Associate", 12),
         "pl-300": ("Associate", 12), "dp-750": ("Associate", 12), "ai-103": ("Associate", 12), "ai-200": ("Associate", 12),
         "ai-300": ("Associate", 12),
         "gcp-cloud-digital-leader": ("Foundational", 10)}


def db():
    return sqlite3.connect(f"file:{SITE}/data/content.db?mode=ro", uri=True)


def cloud(cert):
    return json.loads(db().execute("SELECT json FROM certifications WHERE id=?", (cert,)).fetchone()[0])["cloud"]


def stubs(cert):
    """Planned outlines and built projects of one certification, by id."""
    rows = db().execute("SELECT json FROM items WHERE cert=? AND kind IN ('project_stub','project')", (cert,))
    return {d["id"]: d for d in (json.loads(j) for (j,) in rows)}


def place(s):
    return [COLS[int(s[1]) - 1], ROWS[s[0]]] if re.fullmatch(r"[abc][1-5]", s) else [float(v) for v in s.split(",")]


def zone_box(a, b):
    """Corners of a zone: two grid cells such as a2 b3 (with room around the blocks), or two points."""
    (x0, y0), (x1, y1) = sorted([place(a), place(b)])
    if "," in a:
        return {"from": [x0, y0], "to": [x1, y1]}
    y0, y1 = sorted([y0, y1])
    return {"from": [round(x0 - 1.8, 1), round(y0 - 1.8, 1)], "to": [round(x1 + 1.7, 1), round(y1 + 1.8, 1)]}


def cells(s):
    return [c.strip() for c in s.split("|")]


def pairs(s):
    return [[v.strip() for v in p.split(":", 1)] for p in s.split(";") if p.strip()]


def parse(path, cert):
    pid = Path(path).stem
    stub = stubs(cert)[pid]
    level, minutes = ("Hands-on", 12) if cert.startswith("mc-") else LEVEL.get(cert, ("Professional", 14))
    p = {"id": pid, "tag": stub["tag"], "track": stub["track"], "domain": stub["domain"], "skills": stub["skills"],
         "area": "", "title": stub["title"], "subtitle": "", "level": level, "minutes": minutes,
         "chips": [], "zones": [], "nodes": [], "flows": [], "scenes": [], "cheat": [], "refs": []}
    for no, line in enumerate(Path(path).read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        key, _, rest = line.partition(" ")
        try:
            apply(p, key, rest.strip())
        except (ValueError, IndexError, KeyError) as e:
            raise SystemExit(f"{path}:{no}: {e!r}: {line[:90]}")
    p["refs"] = [link(DOCS[cloud(cert)], u) for u in p["refs"]]
    ids = [f["id"] for f in p["flows"]]
    for s in p["scenes"]:
        s["flows"] = ids if s["flows"] == ["all"] else s["flows"]
    return p


def apply(p, key, rest):
    if key in ("area", "title"):
        p[key] = rest
    elif key == "sub":
        p["subtitle"] = rest
    elif key == "chips":
        p["chips"] = [{"label": a, "value": b} for a, b in zip(CHIPS, cells(rest), strict=True)]
    elif key == "zone":
        head, label = cells(rest)
        zid, tone, a, b = head.split()
        p["zones"].append({"id": zid, "label": label, **zone_box(a, b), "tone": tone, "labelAt": 0.5})
    elif key == "n":
        head, *text = cells(rest)
        nid, shape, tone, at, *icon = head.split()
        n = {"id": nid, "label": text[0], "sub": text[1], "shape": shape, "tone": tone, "at": place(at)}
        if icon:
            n["icon"] = icon[0]
        n["info"] = text[2]
        if len(text) > 3:
            n["here"] = text[3]
        p["nodes"].append(n)
    elif key == "f":
        fid, kind, *path = rest.split()
        p["flows"].append({"id": fid, "kind": kind, "path": path})
    elif key == "s":
        title, show, focus, flows = cells(rest)
        p["scenes"].append({"kind": KINDS[len(p["scenes"])], "title": title, "caption": "",
                            "show": "all" if show == "all" else show.split(), "focus": focus.split(), "flows": flows.split()})
    elif key == "t":
        s = p["scenes"][-1]
        s["caption"] = (s["caption"] + " " + rest).strip()
    elif key == "co":
        node, title, lines = cells(rest)
        p["scenes"][-1]["callout"] = {"node": node, "side": "bottom", "title": title, "lines": [x.strip() for x in lines.split(";")]}
    elif key == "cards":
        p["scenes"][-1]["cards"] = [{"title": a, "text": b} for a, b in pairs(rest)]
    elif key == "notes":
        p["scenes"][-1]["notes"] = dict(pairs(rest))
    elif key == "k":
        a, b = cells(rest)
        p["cheat"].append([a, b])
    elif key == "r":
        p["refs"] += rest.split()
    else:
        raise ValueError(f"unknown key {key}")
