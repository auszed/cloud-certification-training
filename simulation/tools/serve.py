"""Serve the site over http with caching disabled and Range support, so edited JS reloads and videos can seek.

Usage: uv run --no-project tools/serve.py [root] [port]
"""
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Handler(SimpleHTTPRequestHandler):
    """Static file handler that disables caching and answers byte-range requests."""

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def do_GET(self):
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        path = Path(self.translate_path(self.path))
        if not match or not path.is_file():
            return super().do_GET()
        size = path.stat().st_size
        start, end = match.groups()
        first = int(start) if start else max(0, size - int(end))
        last = min(int(end), size - 1) if start and end else size - 1
        if first > last:
            self.send_error(416)
            return
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Range", f"bytes {first}-{last}/{size}")
        self.send_header("Content-Length", str(last - first + 1))
        self.end_headers()
        with path.open("rb") as f:
            f.seek(first)
            self.wfile.write(f.read(last - first + 1))


class Server(ThreadingHTTPServer):
    """Threaded server with a deep listen backlog, so a burst of script requests is not refused on Windows."""

    request_queue_size = 128


if __name__ == "__main__":
    root = sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).resolve().parent.parent)
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8000
    print(f"Serving {root} at http://localhost:{port}/", flush=True)
    Server(("127.0.0.1", port), partial(Handler, directory=root)).serve_forever()
