# Local preview server: like `python3 -m http.server`, but tells the browser not to cache, so every
# reload shows the latest files. Run: python3 serve.py  → http://127.0.0.1:8123
import http.server, functools

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

http.server.ThreadingHTTPServer(('127.0.0.1', 8123), functools.partial(NoCache, directory='.')).serve_forever()
