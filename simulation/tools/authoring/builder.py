"""Write js/builder-data.js: one short description per product for the Architecture Builder.

A product takes its line from builder-desc.txt (id|text); otherwise the first sentence of its library summary.
Usage: uv run --no-project builder.py
"""
import json
import re
import sqlite3
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
ROW = re.compile(r"^\s*'([^']+)':\s*\{ name: '((?:[^'\\]|\\.)*)'", re.M)


def library():
    """Library summaries by id and by lower-case name."""
    con = sqlite3.connect(f"file:{SITE / 'data' / 'content.db'}?mode=ro", uri=True)
    out = {}
    for (text,) in con.execute("select json from items where kind='library'"):
        item = json.loads(text)
        out[item["id"]] = item["summary"]
        out.setdefault(item["name"].lower(), item["summary"])
    return out


def main():
    lib = library()
    rows = (HERE / "builder-desc.txt").read_text(encoding="utf-8").splitlines()
    written = dict(row.split("|", 1) for row in rows if row)
    desc = {}
    for cloud in ["aws", "azure", "gcp", "databricks"]:
        for pid, name in ROW.findall((SITE / "js" / f"{cloud}-icons.js").read_text(encoding="utf-8")):
            if pid.startswith("gcp-c-"):  # category icons, not products
                continue
            summary = lib.get(pid) or lib.get(name.replace("\\'", "'").lower())
            desc[pid] = written.get(pid) or re.split(r"(?<=[.!?])\s", summary.strip())[0]
    body = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}" for k, v in desc.items())
    head = "/* What each product does, in one line, for the Architecture Builder. Written by tools/authoring/builder.py. */\n"
    (SITE / "js" / "builder-data.js").write_text(f"{head}App.builderDesc = {{\n{body},\n}};\n", encoding="utf-8")
    print(len(desc), "products")


main()
