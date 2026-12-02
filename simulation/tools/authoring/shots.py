"""Open pages of the site from disk and content.db, without a server and without saving progress, and take screenshots.

Usage: uv run --no-project --with playwright shots.py <cert> <out folder> <path>...    path: overview, home, labs/<id>; add +solve to solve a lab first
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

import site_page

cert, out, paths = sys.argv[1], Path(sys.argv[2]), sys.argv[3:]
with sync_playwright() as pw:
    page = site_page.open_page(pw, cert)
    page.on("console", lambda m: m.type == "error" and print("console:", m.text))
    page.on("pageerror", lambda e: print("page error:", e))
    page.evaluate("() => { App.store.save = () => {}; App.store.send = () => {}; }")
    for p in paths:
        path, _, action = p.partition("+")
        page.evaluate("h => { location.hash = App.certHash(h); }", path)
        page.wait_for_timeout(500)
        if action == "solve":
            page.get_by_text("Show solution", exact=True).click()
        if action in ("check", "solve"):
            page.get_by_text("Check my work", exact=True).click()
        page.screenshot(path=str(out / f"{p.replace('/', '_')}.png"), full_page=True)
        wide = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        print(p, "ok" if wide <= 0 else f"page is {wide} px too wide")
