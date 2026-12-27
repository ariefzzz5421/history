"""Serve the static History site and the same section URLs used by Vercel."""
import json
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parent
ROUTES = {entry['source']: entry['destination']
          for entry in json.loads((ROOT / 'vercel.json').read_text())['rewrites']}


class HistoryHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        url = urlsplit(self.path)
        path = unquote(url.path)
        if path + '/' in ROUTES or path in ('/agama','/negara'):
            self.send_response(308)
            self.send_header('Location', path + '/' + ('?' + url.query if url.query else ''))
            self.end_headers()
            return
        if path.startswith('/assets/sprites/') or path=='/assets/map-relief.webp':
            asset=(ROOT/'public'/path.lstrip('/')).resolve()
            if not asset.is_relative_to(ROOT/'public/assets') or not asset.is_file():
                self.send_error(404)
                return
            self.path='/public'+path
        elif path in ROUTES:
            self.path = ROUTES[path]
        elif path not in ('/', '/index.html', '/agama/', '/agama/index.html', '/negara/', '/negara/index.html'):
            asset = (ROOT / path.lstrip('/')).resolve()
            if not asset.is_relative_to(ROOT / 'assets') or not asset.is_file():
                self.send_error(404)
                return
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8183
    ThreadingHTTPServer(('127.0.0.1', port), HistoryHandler).serve_forever()
