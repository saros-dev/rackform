"""Small standard-library HTTP server for the simulator and its domain API."""
import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
from engine import CATALOG, compatibility, endpoints, link_error, performance, power

STATIC = Path(__file__).resolve().parent.parent / 'dist'


class Handler(BaseHTTPRequestHandler):
    def respond(self, code, payload):
        data = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        name = unquote(urlsplit(self.path).path)
        if name == '/api/catalog':
            return self.respond(200, CATALOG)
        target = (STATIC / name.lstrip('/')).resolve() if name != '/' else STATIC / 'index.html'
        if not target.is_file() or not target.is_relative_to(STATIC):
            return self.send_error(404)
        data = target.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', mimetypes.guess_type(target.name)[0] or 'application/octet-stream')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if urlsplit(self.path).path not in ('/api/compatibility', '/api/performance', '/api/link', '/api/power'):
            return self.send_error(404)
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= 3_000_000:
                raise ValueError('Invalid request size')
            payload = json.loads(self.rfile.read(length))
            route = urlsplit(self.path).path
            if route == '/api/compatibility':
                result = {'errors': compatibility(payload['device']), 'watts': power(payload['device'])}
            elif route == '/api/performance':
                result = performance(payload['key'], payload['mode'], payload['work'], payload.get('eff', .75), payload.get('path', '4x16'))
            elif route == '/api/power':
                result = {'watts': power(payload['device'])}
            else:
                result = {'error': link_error(payload['lab'], payload['link'])}
            self.respond(200, result)
        except (ValueError, KeyError, TypeError, ZeroDivisionError, AttributeError) as error:
            self.respond(400, {'error': str(error)})


if __name__ == '__main__':
    ThreadingHTTPServer(('0.0.0.0', 8080), Handler).serve_forever()
