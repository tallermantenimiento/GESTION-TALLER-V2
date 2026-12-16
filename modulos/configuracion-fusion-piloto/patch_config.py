"""Small reversible patch to the actual LDH configuracion.html (development only)."""
from pathlib import Path
from hashlib import sha256
import sys
BASE='9f090007351facae00bf65b65bf5e2e121abe2f4c3d9949539f7cd0786f864cd'
def patch(raw):
    if sha256(raw).hexdigest()!=BASE: raise ValueError('Configuración base no coincide')
    s=raw.decode('utf-8')
    def one(a,b):
        nonlocal s
        if s.count(a)!=1: raise ValueError('Anclaje no único: '+a[:90])
        s=s.replace(a,b,1)
    one('<script id="ldhFusionDraft">\n(() => {','''<script id="ldhFusionDraft">
(() => {
    // Solo se activa en el servidor local de desarrollo, que marca el HTML
    // y no ejecuta scripts de sincronización. No es una ruta de producción.
    const localCommon = document.documentElement.dataset.ldhCommonPreview === '1' &&
        location.protocol === 'http:' && location.hostname === '127.0.0.1';
    if (localCommon) window.__LDH_COMMON_PREVIEW_R1 = true;''')
    one('    if (location.hash.startsWith(prefix)) {','    if (localCommon) { /* El receptor común administra su propio nonce, sin sessionStorage. */ }\n    else if (location.hash.startsWith(prefix)) {')
    one("    document.addEventListener('DOMContentLoaded', () => {\n        const select = document.getElementById('cfgListSel');","    if (localCommon) window.LDHCommonR1LoadRecipe = loadDraft;\n\n    document.addEventListener('DOMContentLoaded', () => {\n        const select = document.getElementById('cfgListSel');")
    one('    loadData() {\n        // LDH_CONCEPT_CATALOG_GUARD_V1:', '''    loadData() {
        if (window.__LDH_COMMON_PREVIEW_R1) {
            // Una sesión local nueva no recupera catálogos ni datos de trabajo.
            this.state = {concepts:[],variableConceptsV1:[],miniAgenda:[],deliveries:[],purchases:[],deliveryCompanies:[],conceptTombstones:{},deliveryOrders:{prefixOrder:{},refOrder:{}}};
            this.conceptCatalogVerified = false;
            this.refreshConceptSelects();
            this.refreshCompanySelects();
            return;
        }
        // LDH_CONCEPT_CATALOG_GUARD_V1:''')
    one('saveData() {\n        // LDH_CONCEPT_CATALOG_GUARD_V1:', 'saveData() {\n        if (window.__LDH_COMMON_PREVIEW_R1) return false;\n        // LDH_CONCEPT_CATALOG_GUARD_V1:')
    for a in ('    async saveConfig() {','    async delConfig() {','  function save(finalize){','  async function deleteVariableConcept(){','  function toggleArchive(){','  function sendPaint(prefix){'):
        one(a,a+"\n    if (window.__LDH_COMMON_PREVIEW_R1) return;")
    one("standardCard=view.querySelector(':scope > .card');","standardCard=window.__LDH_COMMON_PREVIEW_R1 ? document.getElementById('cfgName')?.closest('.card') : view.querySelector(':scope > .card');")
    one("consumeVariablePaintReturn();const sl","if(!window.__LDH_COMMON_PREVIEW_R1)consumeVariablePaintReturn();const sl")
    one('</body></html>','''<script id="LDH_COMMON_CONFIG_R1_BOOT">
if (window.__LDH_COMMON_PREVIEW_R1) {
    // El servidor de desarrollo suministra únicamente scripts permitidos y CSP.
    import('./configuracion-fusion-piloto/configuration-integration.mjs')
      .then(module => module.startCommonPreview(document, window))
      .catch(error => {
        const status = document.getElementById('cfgFusionDraftStatus');
        if (status) status.textContent = 'Recepción no confirmada: ' + error.message;
      });
}
</script>
</body></html>''')
    return s.encode('utf-8')
if __name__=='__main__':
    Path(sys.argv[2]).write_bytes(patch(Path(sys.argv[1]).read_bytes()))
