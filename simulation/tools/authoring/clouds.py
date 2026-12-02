"""Catalog rows and role paths of the clouds. The AWS rows are kept as they are in content.db; every row names its cloud.

Usage: uv run --no-project clouds.py    import the catalog and roles into content.db
"""
import json

import pj
from micro import load


def rows(table):
    """Rows of `certifications` or `roles` in their order."""
    return [json.loads(j) for (j,) in pj.db().execute(f"SELECT json FROM {table} ORDER BY pos")]


def main():
    for table, fn in (("certifications", "addCertifications"), ("roles", "addRoles")):
        load("", table, fn, [{"cloud": "aws", **r} for r in rows(table)])


main()
