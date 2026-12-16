"""Generate isolated LDH Configuration from exact development HTML; no cloud code."""
from hashlib import sha256
from pathlib import Path
import argparse,re

BASE_SHA256='9f090007351facae00bf65b65bf5e2e121abe2f4c3d9949539f7cd0786f864cd'
HERE=Path(__file__).resolve().parent

def extract(base):
    raw=Path(base).read_bytes()
    if sha256(raw).hexdigest()!=BASE_SHA256:raise ValueError('Configuración base no coincide')
    s=raw.decode('utf-8')
    script=s.split('<script id="ldhFusionDraft">',1)[1].split('</script>',1)[0]
    # Extract the real editor's validators and loader, without sessionStorage,
    # URL fragment parser, or handlers that connect to the rest of the app.
    validators=script[script.index('    const nameKey'):script.index('    async function decodeFusionPayload')]
    validators+=script[script.index('    function assemblyRecipeSignature'):script.index('    function loadDraft')]
    loader=script[script.index('    function loadDraft'):script.index("    document.addEventListener('DOMContentLoaded'")]
    rows_start=s.index("    addConfigRow(tableId, name='', mm='', v='', stockMatId='') {")
    rows_end=s.index('    textToTable() {',rows_start)
    row_methods=s[rows_start:rows_end]
    js='// Generated from LDH configuracion.html at 7147c135; isolated adapter.\n'
    js+='export function makeLoader(window, document, App){\n'+validators+loader+'\n    return loadDraft;\n}\n'
    js+='export function makeApp(document){\n  const App={state:{concepts:[],variableConceptsV1:[]},\n'+row_methods+'''
    _decorateCfgRowStockPill(tr){tr.querySelector('.cfg-stock-pill').textContent='Vínculo incluido en receta · Stock no consultado';},
    _autoLinkCfgRowByExactName(){},
  };return App;
}
'''
    fragment_start=s.index('<div class="header">',s.index('<!-- /LDH IA API SETTINGS R1 SAFE -->'))
    fragment_end=s.index('<div id="modalOverlay"',fragment_start)
    html=s[fragment_start:fragment_end]
    # Keep the actual structure/table IDs; strip display-only or network actions.
    html=html[:html.index('                <div class="ldh-plan-upload">')]+'''
                <div class="ldh-plan-upload">
                    <div><label>Vincular PDF desde este equipo</label><input id="pilotPdfFile" type="file" accept=".pdf,application/pdf" disabled></div>
                </div>
                <div id="conceptPlanProgress" class="ldh-plan-progress" role="status"></div>
                <div id="conceptPlanList" class="ldh-plan-list"><div class="ldh-plan-empty">Esperando paquete.</div></div>
                <details class="ldh-plan-trash" id="conceptPlanTrashBox">
                    <summary>Papelera de vínculos <span id="conceptPlanTrashCount">(0)</span></summary>
                    <div id="conceptPlanTrashList" class="ldh-plan-list"></div>
                </details>
                <div class="pilot-model" id="pilotModel"><h3>Modelo 3D del concepto</h3><p id="pilotModelStatus">Esperando paquete.</p><button class="btn btn-primary" type="button" disabled>VER 3D</button></div>
            </div>
        </div>
    </div>
</div>
'''
    toolbar_start=html.index('<div class="toolbar"')
    toolbar_end=html.index('<p id="cfgFusionDraftStatus"',toolbar_start)
    # Loader expects the existing selector. No production actions in this harness.
    html=html[:toolbar_start]+'''<div class="toolbar pilot-toolbar">
      <select id="cfgListSel" disabled><option value="">- Borrador de Fusion -</option></select>
      <button class="btn btn-primary" id="btnSaveCfg" disabled>Guardar Concepto</button>
    </div>
    '''+html[toolbar_end:]
    html=re.sub(r'\s+onclick="[^"]*"',' disabled',html)
    html=html.replace('Selecciona un concepto guardado para vincular sus planos.','Esperando paquete de Fusion.')
    html=html.replace('id="btnToggleEditor"','id="btnToggleEditor" disabled')
    html=html.replace('id="cfgName"','id="cfgName" readonly').replace('id="cfgVars"','id="cfgVars" readonly')
    html=html.replace('id="cfgTxtLines"','id="cfgTxtLines" readonly').replace('id="cfgTxtUnits"','id="cfgTxtUnits" readonly')
    html=html.replace('<div id="cfgTableEditor"','<div id="pilotCompound" hidden><label for="pilotPart">Modelo del concepto compuesto</label><select id="pilotPart"></select></div><div id="cfgTableEditor"')
    html='''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>LDH · Configuración — prueba local</title><link rel="stylesheet" href="pilot.css"></head>
<body class="ldh-module-standalone"><div class="main"><div id="view-config" class="view active">
<section class="card pilot-notice"><strong>LDH PLATFORM · CONFIGURACIÓN DE DESARROLLO</strong><p id="pilotStatus" role="status">Comprobando paquete de Fusion…</p><p>Borrador temporal. Sin conexión a Stock real, sin guardado en la nube y sin publicar el diseño.</p></section>
'''+html+'''<script type="module" src="pilot.mjs"></script></body></html>'''
    styles=list(re.finditer(r'<style\b[^>]*>(.*?)</style>',s,re.S))
    css='\n'.join(styles[i][1] for i in [0,1,2,4,5,6,7,8])+'\n'+(HERE/'pilot-extra.css').read_text(encoding='utf-8')
    return {'pilot.html':html.encode(),'pilot.css':css.encode(),'editor.generated.mjs':js.encode()}

def build(base,out,transfer):
    out=Path(out);out.mkdir(parents=True,exist_ok=True)
    data=extract(base)
    # One module bundle, retaining the immutable source files for review.
    data['pilot.mjs']=data['editor.generated.mjs']+b'\n'+(HERE/'assets.mjs').read_bytes()+b'\n'+(HERE/'config-pilot.mjs').read_bytes()
    for name in ('draft-receiver.mjs','recipe-validation.mjs'):
        data[name]=(Path(transfer)/name).read_bytes()
    for k,v in data.items():(out/k).write_bytes(v)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--base',required=True,type=Path);p.add_argument('--out',type=Path,default=HERE/'generated');p.add_argument('--transfer',required=True,type=Path);a=p.parse_args();build(a.base,a.out,a.transfer)
