"""Check the docs links of .pj, .lab and .bank files through their Markdown versions, and save each page for grep.

Usage: uv run --no-project refs.py <file.pj | file.lab | code.js>...  check the refs of projects, labs and code drills
       uv run --no-project refs.py glue/latest/dg/x.html ...      fetch pages by path
       uv run --no-project refs.py azure <files or paths>...      the same for Microsoft Learn; "github:en/x" means docs.github.com/en/x
       uv run --no-project refs.py gcp <files or paths>...        the same for Google Cloud (docs.cloud.google.com)
       uv run --no-project refs.py databricks <files or paths>... the same for Databricks; "spark:x.html" and "mlflow:x" mean the Spark and MLflow docs
"""
import html
import re
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DOCS = Path(__file__).parent / "docs"


def markdown(path):
    """Address of a page's Markdown version, and the name of its saved copy."""
    page = path.split("#")[0]
    if page.startswith("github:"):
        page = page.removeprefix("github:")
        return f"https://docs.github.com/api/article/body?pathname=/{page}", f"gh_{page.replace('/', '_')}.md"
    if page.startswith("spark:"):  # HTML only
        return f"https://spark.apache.org/docs/latest/{page[6:]}", f"spark_{page[6:].strip('/').replace('/', '_')}.md"
    if page.startswith("mlflow:"):
        return f"https://mlflow.org/docs/latest/{page[7:].strip('/')}.md", f"mlflow_{page[7:].strip('/').replace('/', '_')}.md"
    if CLOUD == "databricks":
        return f"https://docs.databricks.com/aws/en/{page.strip('/')}.md", f"dbx_{page.strip('/').replace('/', '_')}.md"
    if CLOUD == "azure":
        return f"https://learn.microsoft.com/en-us/{page}?accept=text/markdown", f"az_{page.strip('/').replace('/', '_')}.md"
    if CLOUD == "gcp":
        return f"https://docs.cloud.google.com/{page.strip('/')}.md", f"gcp_{page.strip('/').replace('/', '_')}.md"
    md = page.removesuffix(".html") + ".md"
    return f"https://docs.aws.amazon.com/{md}", md.replace("/", "_")


def fetch(path, tries=8):
    """Check and save one page. A page of Microsoft Learn that is already saved counts as checked, because the site limits requests."""
    url, name = markdown(path)
    if CLOUD == "azure" and (DOCS / name).exists():
        return path, 200, name
    req = urllib.request.Request(url, headers={"User-Agent": "linkcheck"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read()
            if path.startswith("spark:"):
                body = re.sub(r"\n\s*\n+", "\n\n", html.unescape(re.sub(r"(?s)<(script|style|nav).*?</\1>|<[^>]+>", "", body.decode("utf-8")))).encode("utf-8")
            if body.lstrip()[:5].lower() == b"<!doc":
                return path, "no such page", ""
            (DOCS / name).write_bytes(body)
            return path, resp.status, name
    except urllib.error.HTTPError as e:
        if e.code == 429 and tries:
            time.sleep(int(e.headers.get("Retry-After") or 15))
            return fetch(path, tries - 1)
        return path, e.code, ""
    except urllib.error.URLError as e:
        return path, str(e.reason), ""


args = sys.argv[1:]
CLOUD = args.pop(0) if args[0] in ("azure", "gcp", "databricks") else "aws"
paths, fetched = set(), []
for a in args:
    if a.endswith((".pj", ".lab", ".bank")):
        for line in Path(a).read_text(encoding="utf-8").splitlines():
            if line.startswith(("r ", "qr ", "doc ")):
                paths.update(line.split()[1:])
    elif a.endswith(".js"):  # code drills: the docs links in their refs
        site = {"azure": r"learn\.microsoft\.com/en-us", "gcp": r"docs\.cloud\.google\.com", "databricks": r"docs\.databricks\.com/aws/en"}.get(CLOUD, r"docs\.aws\.amazon\.com")
        text = Path(a).read_text(encoding="utf-8")
        paths.update(re.findall(rf'"https://{site}/([^"#?]+)', text))
        for name, other in (("github", r"docs\.github\.com"), ("spark", r"spark\.apache\.org/docs/latest"), ("mlflow", r"mlflow\.org/docs/latest")):
            paths.update(f"{name}:{p}" for p in re.findall(rf'"https://{other}/([^"#?]+)', text))
    else:
        fetched.append(a)
with ThreadPoolExecutor(2 if CLOUD == "azure" else 6) as pool:
    results = list(pool.map(fetch, sorted(paths) + fetched))
for p, s, f in results:
    if s != 200:
        print("BROKEN", s, p)
    elif p in fetched:
        print("ok", f)
print(len(results), "checked,", sum(s != 200 for _, s, _ in results), "broken")
