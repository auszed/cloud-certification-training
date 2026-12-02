"""Open the site in headless Chrome from disk and content.db: no server, empty progress."""
import json
import mimetypes
import sys

import pj

sys.path.insert(0, str(pj.SITE / "tools"))
import validate  # noqa: E402

ITEMS = {"visuals": "visual", "library": "library", "lessons": "lesson", "explainers": "explainer",
         "explainerStubs": "explainer_stub", "projects": "project", "projectStubs": "project_stub", "labs": "lab", "cases": "case"}


def content(cert):
    c = pj.db()
    out = {"guide": json.loads(c.execute("SELECT json FROM guides WHERE cert=?", (cert,)).fetchone()[0]),
           "questions": [json.loads(j) for (j,) in c.execute("SELECT json FROM questions WHERE cert=? ORDER BY pos", (cert,))]}
    for key, kind in ITEMS.items():
        rows = c.execute(validate.ITEMS_SQL, (kind, cert))
        out[key] = [json.loads(j) for (j,) in rows]
    return out


def open_page(pw, cert):
    """The site, served from disk and content.db through request interception, with empty progress."""
    c = pj.db()
    rows = lambda table: [json.loads(j) for (j,) in c.execute(f"SELECT json FROM {table} ORDER BY pos")]
    data, certs = content(cert), rows("certifications")
    for r in certs:
        if r["id"] == cert and r["status"] != "ready":  # a planned credential can be previewed too
            r.update(status="ready", code=data["guide"]["code"])
    api = {"/api/progress": {"examSim.cert": cert},
           "/api/catalog": {"certifications": certs, "roles": rows("roles")},
           f"/api/content/{cert}": data}

    def serve(route):
        path = route.request.url.split("sim.test", 1)[1].split("?")[0]
        if path in api:
            return route.fulfill(json=api[path])
        f = pj.SITE / (path.lstrip("/") or "index.html")
        if not f.is_file():
            return route.fulfill(status=404)
        route.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(f.name)[0] or "text/plain")

    page = pw.chromium.launch(channel="chrome", headless=True).new_page(viewport={"width": 1350, "height": 950})
    page.route("**/*", serve)
    page.goto("http://sim.test/")
    page.wait_for_function("Boolean(window.App && App.guide && App.projectPage && document.querySelector(\"#view\").children.length)")
    return page
