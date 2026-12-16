"""Real-HTML preview runner: allowed scripts, local HTTP, no real data."""
import json,re,sys,unittest
from pathlib import Path
from urllib.request import urlopen,Request
from urllib.error import HTTPError
from tempfile import TemporaryDirectory
import os
sys.path.insert(0,os.environ['LDH_TRANSFER_DIR'])
from draft_transfer import LocalTransfer
from fixture import fixture
from preview_server import ConfigurationSession,resources,CSP,SCRIPT_RE

ROOT=Path(__file__).resolve().parents[2]
class PreviewTests(unittest.TestCase):
    def test_exact_loader_editor_and_development_gate(self):
        files=resources(ROOT)
        base=(ROOT/'modulos/configuracion.html').read_text()
        local=files['modulos/configuracion.html'].decode()
        self.assertIn('data-ldh-common-preview="1"',local)
        self.assertIn('<body inert>',local)
        scripts=list(SCRIPT_RE.finditer(local))
        self.assertEqual(len(scripts),5)
        for script in scripts:self.assertIn(script[0],base)
        self.assertIn('window.App = App;',local)
        self.assertIn('window.LDHCommonR1LoadRecipe = loadDraft;',local)
        self.assertNotIn('id="LDH_CONCEPT_PLANS_FIREBASE_V2_EXTERNAL_LINKS"',local)
        self.assertNotIn('type="module"', ''.join(m[0] for m in scripts))
        self.assertIn("connect-src http://127.0.0.1:*",CSP)
        self.assertNotIn('https:',CSP)
    def test_http_actual_module_and_transfer_origin(self):
        with TemporaryDirectory() as tmp:
            files=resources(ROOT)
            session=ConfigurationSession(fixture(Path(tmp)),files,LocalTransfer,ttl=30)
            try:
                base=session.origin+session.prefix
                for path,raw in files.items():
                    with urlopen(base+path) as r:
                        self.assertEqual(r.read(),raw)
                        self.assertEqual(r.headers.get('Content-Security-Policy'),CSP)
                        self.assertEqual(r.headers.get('Cache-Control'),'no-store')
                with urlopen(base+'modulos/ldh-concept-deletions.js?v=20261211-1') as r:
                    self.assertEqual(r.status,200)
                with self.assertRaises(HTTPError):urlopen(base+'../configuracion.html')
                with self.assertRaises(HTTPError):urlopen(Request(base+'modulos/configuracion.html',headers={'Host':'evil.test'}))
                endpoint=f'http://127.0.0.1:{session.transfer.port}/{session.transfer.nonce}/manifest'
                with self.assertRaises(HTTPError):urlopen(Request(endpoint,headers={'Origin':'https://example.com'}))
                with urlopen(Request(endpoint,headers={'Origin':session.origin})) as r:
                    self.assertEqual(json.load(r)['schema'],'ldh-config-assets-1')
            finally:session.close()
if __name__=='__main__':unittest.main()
