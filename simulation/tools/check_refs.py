# /// script
# requires-python = ">=3.12"
# ///
"""Check that every official link in the content exists (needs internet). Run: uv run tools/check_refs.py

docs.aws.amazon.com answers 200 even for missing .html pages, so each link is checked through its .md twin.
Some missing pages answer 200 there too, with an HTML error page instead of Markdown.
Microsoft Learn limits requests (429), so those links wait and try again.
"""
import json
import re
import sqlite3
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "data"


HOSTS = r"(?:docs\.)?aws\.amazon\.com|learn\.microsoft\.com|docs\.github\.com|(?:docs\.)?cloud\.google\.com|(?:docs|www)\.databricks\.com|spark\.apache\.org|mlflow\.org"


def links():
    """Links to the clouds' sites in every JSON column of content.db."""
    con = sqlite3.connect(f"file:{(ROOT / 'content.db').as_posix()}?mode=ro", uri=True)
    sql = " UNION ALL ".join(f"SELECT json FROM {t}" for t in ["certifications", "roles", "guides", "questions", "items"])
    found = set()
    for (text,) in con.execute(sql):
        found.update(re.findall(rf'"(https://(?:{HOSTS})/[^"#?]+)', text))
    return sorted(found)


def status(url, tries=8):
    probe = url[:-5] + ".md" if url.startswith("https://docs.aws.amazon.com/") and url.endswith(".html") else url
    req = urllib.request.Request(probe, method="GET", headers={"User-Agent": "linkcheck"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            missing = probe.endswith(".md") and resp.read(200).lstrip()[:5].lower() == b"<!doc"
            return url, "no such page" if missing else resp.status
    except urllib.error.HTTPError as e:
        if e.code == 429 and tries:
            time.sleep(int(e.headers.get("Retry-After") or 15))
            return status(url, tries - 1)
        return url, e.code
    except urllib.error.URLError as e:
        return url, str(e.reason)


def main():
    urls = links()
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(status, urls))
    bad = [(u, s) for u, s in results if s != 200]
    for u, s in bad:
        print(f"BROKEN {s}: {u}")
    print(json.dumps({"checked": len(urls), "broken": len(bad)}))


main()
