"""Print the doc-verified facts of the question bank for projects: facts.py <cert> <project-id>..."""
import json
import sys

import pj

sys.stdout.reconfigure(encoding="utf-8")
cert, ids = sys.argv[1], sys.argv[2:]
docs = pj.DOCS[pj.cloud(cert)]
c, st = pj.db(), pj.stubs(cert)
guide = json.loads(c.execute("SELECT json FROM guides WHERE cert=?", (cert,)).fetchone()[0])
text = {s["id"]: s["text"] for d in guide["domains"] for t in d["tasks"] for s in t["skills"]}
for pid in ids:
    s = st[pid]
    print(f"\n## {pid} [{s['tag']}] {s['title']} | icons: {' '.join(s.get('icons', []))}")
    for sk in s["skills"]:
        print(f"# {sk} {text[sk]}")
        for (j,) in c.execute("SELECT json FROM questions WHERE cert=? AND skill=? ORDER BY pos", (cert, sk)):
            q = json.loads(j)
            refs = " ".join(r.replace(docs, "") for r in q["refs"])
            print("-", " + ".join(q["options"][a] for a in q["answer"]), "|", q["explanation"], "|", refs)
