#!/usr/bin/env python3
"""
Local CORS proxy for Budget Management portal.
Forwards GET and POST requests to external APIs (TEFAS, canlidoviz, Frankfurter).
Listens on http://127.0.0.1:8421/
Usage:
  GET  http://localhost:8421/<full-target-url>
  POST http://localhost:8421/<full-target-url>  (body forwarded as-is)
"""
from http.server import HTTPServer, BaseHTTPRequestHandler
import urllib.request
import ssl
import json
import os

WATCH_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'butce-portali.html')

PORT = 8421

HEADERS = {
    'User-Agent': (
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) '
        'AppleWebKit/537.36 (KHTML, like Gecko) '
        'Chrome/125.0.0.0 Safari/537.36'
    ),
    'Accept': 'application/json, */*',
    'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8',
}

# SSL context that skips certificate verification (needed for some Turkish sites)
SSL_CTX = ssl.create_default_context()
SSL_CTX.check_hostname = False
SSL_CTX.verify_mode = ssl.CERT_NONE


class ProxyHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/mtime':
            try:
                mtime = os.path.getmtime(WATCH_FILE)
                self._respond(200, json.dumps({'mtime': mtime}).encode())
            except Exception as e:
                self._respond(500, json.dumps({'error': str(e)}).encode())
            return
        self._proxy(method='GET', body=None)

    def do_POST(self):
        length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(length) if length else b''
        self._proxy(method='POST', body=body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def _proxy(self, method, body):
        target = self.path.lstrip('/')
        if not target.startswith('http'):
            self._respond(400, b'{"error":"bad request - path must start with http"}')
            return
        try:
            headers = dict(HEADERS)
            ct = self.headers.get('Content-Type')
            if ct:
                headers['Content-Type'] = ct

            req = urllib.request.Request(target, data=body, headers=headers, method=method)
            with urllib.request.urlopen(req, timeout=15, context=SSL_CTX) as r:
                resp_body = r.read()
                resp_ct = r.headers.get('Content-Type', 'application/json')
            self.send_response(200)
            self.send_header('Content-Type', resp_ct)
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(resp_body)
        except Exception as e:
            self._respond(502, json.dumps({'error': str(e)}).encode())

    def _respond(self, code, body):
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        pass  # silence default logging


if __name__ == '__main__':
    server = HTTPServer(('127.0.0.1', PORT), ProxyHandler)
    print(f'CORS proxy running on http://127.0.0.1:{PORT}/')
    server.serve_forever()
