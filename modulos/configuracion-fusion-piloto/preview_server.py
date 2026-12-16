"""Loopback development runner for the real Configuration module.
No remote scripts, real data, or save operations. Uses the existing transfer server.
"""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread,Timer
from urllib.parse import urlsplit
from uuid import uuid4
import re
CSP="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src http://127.0.0.1:*; object-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'"
SCRIPT_RE=re.compile(r'<script\b(?P<attrs>[^>]*)>(?P<body>.*?)</script\s*>',re.S|re.I)
def preview_html(raw):
    s=raw.decode('utf-8')
    counts={k:0 for k in ('deletions','loader','app','variable','boot')}
    def script(m):
        attrs=m['attrs'];body=m['body']
        key=None
        if attrs.strip()=='src="ldh-concept-deletions.js?v=20261211-1"': key='deletions'
        elif attrs.strip()=='id="ldhFusionDraft"':key='loader'
        elif 'window.App = App;' in body and 'App.init();' in body:key='app'
        elif attrs.strip()=='id="LDH_VARIABLE_CONCEPT_CONFIG_V2_20261002"':key='variable'
        elif attrs.strip()=='id="LDH_COMMON_CONFIG_R1_BOOT"':key='boot'
        if key:
            counts[key]+=1
            return m[0]
        return ''
    s=SCRIPT_RE.sub(script,s)
    if any(n!=1 for n in counts.values()):raise ValueError('Scripts de Configuración inesperados: '+str(counts))
    if s.count('<html lang="es">')!=1 or s.count('<body>')!=1:raise ValueError('HTML de Configuración inesperado')
    s=s.replace('<html lang="es">','<html lang="es" data-ldh-common-preview="1">',1)
    # No controls available before the receiving adapter freezes the editor.
    s=s.replace('<body>','<body inert>',1)
    return s.encode('utf-8')

def resources(root):
    root=Path(root);mods=root/'modulos';sub=mods/'configuracion-fusion-piloto'
    result={'modulos/configuracion.html':preview_html((mods/'configuracion.html').read_bytes()),
            'modulos/ldh-concept-deletions.js':(mods/'ldh-concept-deletions.js').read_bytes()}
    for n in ['configuration-integration.mjs','assets.mjs','generated/draft-receiver.mjs','generated/recipe-validation.mjs']:
        result['modulos/configuracion-fusion-piloto/'+n]=(sub/n).read_bytes()
    return result

MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8'}
class ConfigurationSession:
    def __init__(self,bundle,files,transfer_cls,ttl=600):
        self.prefix='/'+uuid4().hex+'/';self.transfer=None;self.timer=None;self.closed=False
        owner=self
        class Handler(BaseHTTPRequestHandler):
            def log_message(self,*_):pass
            def do_GET(self):
                path=urlsplit(self.path)
                rel=path.path[len(owner.prefix):] if path.path.startswith(owner.prefix) else ''
                query_ok=not path.query or (rel=='modulos/ldh-concept-deletions.js' and path.query=='v=20261211-1')
                if owner.closed or self.headers.get('Host')!=f'127.0.0.1:{self.server.server_port}' or not query_ok or rel not in files:
                    self.send_error(404);return
                raw=files[rel];self.send_response(200)
                self.send_header('Content-Type',MIME[Path(rel).suffix])
                self.send_header('Content-Length',str(len(raw)))
                self.send_header('Cache-Control','no-store')
                self.send_header('Content-Security-Policy',CSP)
                self.send_header('Referrer-Policy','no-referrer')
                self.send_header('X-Content-Type-Options','nosniff')
                self.end_headers();self.wfile.write(raw)
        self.server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
        self.server.daemon_threads=True
        Thread(target=self.server.serve_forever,daemon=True).start()
        self.origin=f'http://127.0.0.1:{self.server.server_port}'
        try:
            self.transfer=transfer_cls(bundle,self.origin,ttl=ttl)
            self.url=f'{self.origin}{self.prefix}modulos/configuracion.html#nonce={self.transfer.nonce}&port={self.transfer.port}'
            self.timer=Timer(ttl,self.close);self.timer.daemon=True;self.timer.start()
        except BaseException:self.close();raise
    def close(self):
        if self.closed:return
        self.closed=True
        if self.timer:self.timer.cancel()
        if self.transfer:self.transfer.close()
        self.server.shutdown();self.server.server_close()
