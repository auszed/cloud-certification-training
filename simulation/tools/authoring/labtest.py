"""Open every lab of a credential in the real page: each task must fail at the start and pass with the solution.

Usage: uv run --no-project --with playwright labtest.py <cert>...
"""
import sys

from playwright.sync_api import sync_playwright

import site_page

with sync_playwright() as pw:
    for cert in sys.argv[1:]:
        page, errors = site_page.open_page(pw, cert), []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.evaluate("() => { App.store.save = () => {}; App.store.send = () => {}; }")
        labs = page.evaluate("App.labsInOrder().map(l => l.id)")
        count = lambda kind: page.locator(f".lab-tasks li.{kind}").count()
        for lab in labs:
            page.evaluate("h => { location.hash = App.certHash(h); }", f"labs/{lab}")
            page.wait_for_function("id => location.hash.endsWith(id) && document.querySelector('.lab-tasks li')", arg=lab)
            page.get_by_text("Check my work", exact=True).click()
            start = (count("ok"), count("bad"))
            page.get_by_text("Show solution", exact=True).click()
            page.get_by_text("Check my work", exact=True).click()
            end = (count("ok"), count("bad"))
            wide = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            good = start[0] == 0 and end[1] == 0 and end[0] == start[1] and wide <= 0 and page.get_by_text("Every check passes").count()
            if not good:
                errors.append(f"{lab}: start {start}, solved {end}, {wide} px too wide")
        print(cert, f"{len(labs)} labs", "clean" if not errors else "\n  " + "\n  ".join(errors))
