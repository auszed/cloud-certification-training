"""Check the AWS docs links of .pj and .lab files through their .md twins, and save each page for grep.

Usage: uv run --no-project refs.py <file.pj | file.lab>...   check the refs of projects and labs
       uv run --no-project refs.py glue/latest/dg/x.html ...   fetch pages by path
"""
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DOCS = Path(__file__).parent / "docs"


def fetch(path):
    md = path.split("#")[0].removesuffix(".html") + ".md"
    req = urllib.request.Request(f"https://docs.aws.amazon.com/{md}", headers={"User-Agent": "linkcheck"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read()
            if body.lstrip()[:5].lower() == b"<!doc":
                return path, "no such page", ""
            (DOCS / md.replace("/", "_")).write_bytes(body)
            return path, resp.status, md.replace("/", "_")
    except urllib.error.HTTPError as e:
        return path, e.code, ""
    except urllib.error.URLError as e:
        return path, str(e.reason), ""


paths, fetched = set(), []
for a in sys.argv[1:]:
    if a.endswith((".pj", ".lab")):
        for line in Path(a).read_text(encoding="utf-8").splitlines():
            if line.startswith(("r ", "qr ")):
                paths.update(line.split()[1:])
    else:
        fetched.append(a)
with ThreadPoolExecutor(6) as pool:
    results = list(pool.map(fetch, sorted(paths) + fetched))
for p, s, f in results:
    if s != 200:
        print("BROKEN", s, p)
    elif p in fetched:
        print("ok", f)
print(len(results), "checked,", sum(s != 200 for _, s, _ in results), "broken")
