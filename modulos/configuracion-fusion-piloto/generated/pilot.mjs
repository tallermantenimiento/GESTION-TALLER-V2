// Generated from LDH configuracion.html at 7147c135; isolated adapter.
export function makeLoader(window, document, App){
    const nameKey = value => String(value || '').normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

    // J47: optional manufacturing geometry, never changes purchasing recipe.
    window.LDHValidateCutGeometryV1 = function(concept, geometry) {
        const result=Object.create(null), cuts=concept?.cutsV1;
        if(!geometry||typeof geometry!=='object'||Array.isArray(geometry)||!cuts)return result;
        const finite=v=>typeof v==='number'&&Number.isFinite(v);
        for(const [name,groups] of Object.entries(geometry)){
            if(!Object.hasOwn(cuts,name)||!Array.isArray(groups)||!groups.length||groups.length>2000)continue;
            const available=new Map(),used=new Map(),refs=new Set();
            for(const cut of cuts[name])available.set(cut.mm,(available.get(cut.mm)||0)+cut.qty);
            let valid=true;
            const endOK=e=>e&&finite(e.offsetMm)&&finite(e.slopeY)&&finite(e.slopeZ)&&finite(e.angleDeg)&&e.angleDeg>0&&e.angleDeg<=90&&Math.abs(e.angleDeg-(90-Math.atan(Math.hypot(e.slopeY,e.slopeZ))*180/Math.PI))<.002;
            for(const g of groups){
                if(!g||typeof g.ref!=='string'||!/^P\d{3,5}$/.test(g.ref)||refs.has(g.ref)||!finite(g.mm)||g.mm<=0||!Number.isSafeInteger(g.qty)||g.qty<1||!['rect','round'].includes(g.section)||!finite(g.widthMm)||g.widthMm<=0||!finite(g.heightMm)||g.heightMm<=0||!endOK(g.endA)||!endOK(g.endB)||g.endA.offsetMm>=0||g.endB.offsetMm<=0){valid=false;break;}
                const extent=e=>g.section==='round'?Math.hypot(e.slopeY,e.slopeZ)*g.widthMm/2:Math.abs(e.slopeY)*g.widthMm/2+Math.abs(e.slopeZ)*g.heightMm/2;
                const geometricLength=g.endB.offsetMm-g.endA.offsetMm+extent(g.endA)+extent(g.endB);
                if(Math.abs(geometricLength-g.mm)>.035){valid=false;break;}
                refs.add(g.ref);used.set(g.mm,(used.get(g.mm)||0)+g.qty);
                if(used.get(g.mm)>(available.get(g.mm)||0)){valid=false;break;}
            }
            if(valid)result[name]=groups.map(g=>({ref:g.ref,mm:g.mm,qty:g.qty,section:g.section,widthMm:g.widthMm,heightMm:g.heightMm,endA:{offsetMm:g.endA.offsetMm,slopeY:g.endA.slopeY,slopeZ:g.endA.slopeZ,angleDeg:g.endA.angleDeg},endB:{offsetMm:g.endB.offsetMm,slopeY:g.endB.slopeY,slopeZ:g.endB.slopeZ,angleDeg:g.endB.angleDeg}}));
        }
        return result;
    };
    function validateAssemblyPreview(preview,geometry,cuts){
        if(!preview||![1,2].includes(preview.v)||!Array.isArray(preview.materials)||preview.materials.length>150||!Array.isArray(preview.parts)||!preview.parts.length||preview.parts.length>250)return null;
        const names=preview.materials;
        if(names.some(n=>typeof n!=='string'||!n||n.length>160)||new Set(names).size!==names.length)return null;
        const counts=new Map(),valid=new Map();
        for(const [mi,name] of names.entries()){
            const groups=geometry&&Object.hasOwn(geometry,name)?geometry[name]:null;
            for(const g of Array.isArray(groups)?groups:[])if(g&&typeof g.ref==='string'&&Number.isSafeInteger(g.qty)&&g.qty>0)valid.set(mi+'|'+g.ref,g.qty);
            if(preview.v===2&&cuts&&Object.hasOwn(cuts,name))for(const cut of cuts[name])if(cut&&Number.isFinite(cut.mm)&&cut.mm>0&&Number.isSafeInteger(cut.qty)&&cut.qty>0&&!(groups||[]).some(g=>g.mm===cut.mm))valid.set(mi+'|L'+String(cut.mm),cut.qty);
        }
        const parts=[];
        for(const p of preview.parts){
            if(!Array.isArray(p)||p.length<8||p.length>18||p.length%2||!Number.isSafeInteger(p[0])||p[0]<-1||p[0]>=names.length||typeof p[1]!=='string'||p.slice(2).some(x=>!Number.isSafeInteger(x)||x<0||x>1000))return null;
            if(p[0]===-1?p[1]!=='':!( /^P\d{3,5}$/.test(p[1]) || (preview.v===2&&/^L\d+(?:\.\d+)?$/.test(p[1])) ))return null;
            const key=p[0]+'|'+p[1];counts.set(key,(counts.get(key)||0)+1);parts.push(p.slice());
        }
        let mapped=0;
        for(const p of parts){const key=p[0]+'|'+p[1];if(p[0]>=0&&valid.get(key)===counts.get(key))mapped++;else{p[0]=-1;p[1]='';}}
        return mapped?{v:preview.v,materials:names.slice(),parts}:null;
    }
    window.LDHValidateAssemblyPreviewV1=validateAssemblyPreview;
    function assemblyRecipeSignature(concept){
        const normalized=rows=>(Array.isArray(rows)?rows:[]).map(line=>{
            const text=String(line).trim(),m=/^([^=]+)=\s*(\d+(?:[.,]\d+)?)\s*\*\s*cantidad$/i.exec(text);
            return m?m[1].trim()+'='+Number(m[2].replace(',','.'))+'*cantidad':text;
        }).sort();
        return JSON.stringify([normalized(concept?.lines),normalized(concept?.units)]);
    }
    window.LDHAssemblyRecipeSignatureV1=assemblyRecipeSignature;

    function validateCompoundFusion(payload){
        const defs=payload?.variableConceptsV1;
        if(payload?.format!=='ldh_concepts_v2'||payload.fusionCompoundV1!==true||!Array.isArray(payload.concepts)||payload.concepts.length||!Array.isArray(defs)||defs.length!==1)throw Error('Formato compuesto Fusion no válido.');
        const d=defs[0],name=String(d?.name||'').trim(),catalog=payload.fusionCatalogV1===true;
        if(!name||name.length>200||d.type!=='compound'||!Array.isArray(d.parts)||d.parts.length<2||d.parts.length>50)throw Error('Se requieren de 2 a 50 modelos con nombre.');
        const ids=new Set(),names=new Set();
        const parts=d.parts.map(p=>{
            const pn=String(p?.name||'').trim(),r=p?.recipe,id=String(p?.id||'');
            if(!pn||pn.length>200||!/^vp_[a-f0-9]{32}$/i.test(id)||ids.has(id)||names.has(nameKey(pn))||r?.fusionOriginIdV1!==id.slice(3))throw Error('Modelos repetidos o procedencia inválida: '+pn);
            ids.add(id);names.add(nameKey(pn));
            const qty=r.fusionInitialQuantityV1;
            if((catalog?r.fusionCatalogV1!==true:(!Number.isSafeInteger(qty)||qty<1||qty>100000))||!Array.isArray(r.lines)||!Array.isArray(r.units)||!(r.lines.length||r.units.length)||r.lines.length+r.units.length>250)throw Error('Receta o cantidad inicial inválida: '+pn);
            const recipe={name:pn,vars:['cantidad'],lines:[],units:[],stockLinks:{lines:{},units:{}},...(catalog?{fusionCatalogV1:true}:{fusionInitialQuantityV1:qty}),fusionOriginIdV1:r.fusionOriginIdV1};
            const totals=new Map();
            for(const kind of ['lines','units']){
                const seen=new Set();
                for(const line of r[kind]){
                    const m=typeof line==='string'&&/^([^=\r\n]+)=(\d+(?:\.\d+)?)\*cantidad$/.exec(line);
                    const n=m&&Number(m[2]),label=m&&m[1].trim(),link=label&&Object.hasOwn(r.stockLinks?.[kind]||{},label)?r.stockLinks[kind][label]:'';
                    if(!m||!label||label.length>160||seen.has(nameKey(label))||!Number.isFinite(n)||n<=0||(kind==='units'&&!Number.isSafeInteger(n))||typeof link!=='string'||!link.trim()||['__proto__','constructor','prototype'].includes(label))throw Error('Material no válido o sin ficha de Stock: '+pn);
                    seen.add(nameKey(label));recipe[kind].push(label+'='+m[2]+'*cantidad');recipe.stockLinks[kind][label]=link;
                    if(kind==='lines')totals.set(label,n);
                }
            }
            if(totals.size){
                recipe.fusionCutsRequiredV1=true;recipe.commercialBarMmV1=6000;recipe.cutsV1={};
                for(const [label,total] of totals){
                    const cuts=Object.hasOwn(r.cutsV1||{},label)?r.cutsV1[label]:null;
                    if(!Array.isArray(cuts)||!cuts.length||cuts.length>2000||cuts.some(x=>!Number.isFinite(x?.mm)||x.mm<=0||!Number.isSafeInteger(x?.qty)||x.qty<1)||cuts.reduce((n,x)=>n+x.qty,0)>2000||Math.abs(cuts.reduce((n,x)=>n+x.mm*x.qty,0)-total)>.005)throw Error('Despiece incompleto o no coincide con los mm: '+pn+' / '+label);
                    recipe.cutsV1[label]=cuts.map(x=>({mm:x.mm,qty:x.qty}));
                }
                const geometry=window.LDHValidateCutGeometryV1(recipe,r.cutGeometryV1||{});
                if(Object.keys(geometry).length)recipe.cutGeometryV1=geometry;
                const preview=validateAssemblyPreview(r.assemblyPreviewV1,geometry,recipe.cutsV1);
                if(preview)recipe.assemblyPreviewV1=preview;
            }
            return {id,name:pn,recipe};
        });
        if(JSON.stringify(parts).length>300000)throw Error('El concepto supera el límite de seguridad de esta importación. Divide el conjunto en varios conceptos.');
        return {name,parts};
    }
    function loadDraft(payload) {
        if(payload?.fusionCompoundV1===true){
            const validated=validateCompoundFusion(payload);
            if(!window.LDH_VariableConceptConfigV2?.loadFusionDraft)throw Error('El editor variable aún no está listo. Vuelve a importar el JSON.');
            return window.LDH_VariableConceptConfigV2.loadFusionDraft(validated);
        }
        const concept = payload?.concepts?.[0];
        const name = typeof concept?.name === 'string' ? concept.name.trim() : '';
        if (payload?.format !== 'ldh_concepts_v2' || !Array.isArray(payload.concepts) || payload.concepts.length !== 1 ||
            !Array.isArray(payload.variableConceptsV1) || payload.variableConceptsV1.length || !name ||
            !Array.isArray(concept.units) || !Array.isArray(concept.lines) ||
            !(concept.lines.length || concept.units.length)) {
            throw new Error('Selecciona el JSON de un despiece exportado desde Fusion.');
        }

        const rows = [];
        for (const [kind, table, pattern] of [
            ['lines', 'cfgTblLines', /^([^=\r\n]+)=(\d+(?:\.\d+)?)\*cantidad$/],
            ['units', 'cfgTblUnits', /^([^=\r\n]+)=(\d+)\*cantidad$/]
        ]) {
            const links = concept.stockLinks?.[kind] || {};
            for (const line of concept[kind]) {
                const match = typeof line === 'string' && pattern.exec(line);
                const quantity = match && Number(match[2]);
                const valid = kind === 'units' ? Number.isSafeInteger(quantity) : Number.isFinite(quantity);
                if (!match || !match[1].trim() || !valid || quantity <= 0) {
                    throw new Error('El despiece contiene un material o una cantidad que no se puede importar.');
                }
                const material = match[1].trim();
                const id = Object.hasOwn(links, material) ? links[material] : '';
                rows.push({table, material, quantity: match[2], id: typeof id === 'string' ? id : ''});
            }
        }

        const select = document.getElementById('cfgListSel');
        const nameInput = document.getElementById('cfgName');
        const draftStatus = document.getElementById('cfgFusionDraftStatus');
        if ((nameInput.value.trim() || document.querySelector('#cfgTblLines tbody input') ||
            document.querySelector('#cfgTblUnits tbody input')) &&
            !window.confirm('¿Sustituir el contenido del editor por el despiece de Fusion?')) return false;

        if (document.getElementById('ldhVariableConceptPanel')) {
            window.LDH_VariableConceptConfigV2?.showMode('standard');
        }
        select.value = '';
        select.dispatchEvent(new Event('change'));
        select.dataset.fusionDraft = 'true';
        select.dataset.fusionCutsRequired = String(!!(concept.fusionCutsRequiredV1 || concept.commercialBarMmV1 === 6000 || concept.cutsV1));
        if (payload.concepts[0].commercialBarMmV1 === 6000 && concept.cutsV1 && typeof concept.cutsV1 === 'object') {
            select.dataset.fusionCuts = JSON.stringify(concept.cutsV1);
        }
        if(concept.cutGeometryV1||concept.assemblyPreviewV1){
            const verified=window.LDHValidateCutGeometryV1(concept,concept.cutGeometryV1||{});
            select.dataset.fusionCutGeometry=JSON.stringify(verified);
            select.dataset.fusionCutGeometryStock=JSON.stringify(concept.stockLinks?.lines||{});
            const assembly=validateAssemblyPreview(concept.assemblyPreviewV1,verified,concept.cutsV1);
            if(assembly){select.dataset.fusionAssemblyPreview=JSON.stringify(assembly);select.dataset.fusionAssemblyRecipe=assemblyRecipeSignature(concept);}
        }
        document.getElementById('cfgTableEditor').style.display = 'block';
        document.getElementById('cfgTextEditor').style.display = 'none';
        const usedNames = new Set([...(App.state.concepts || []), ...(App.state.variableConceptsV1 || [])]
            .map(entry => nameKey(entry?.name)));
        let availableName = name;
        for (let suffix = 2; usedNames.has(nameKey(availableName)); suffix++) {
            availableName = name + ' (' + suffix + ')';
        }
        nameInput.value = availableName;
        document.getElementById('cfgVars').value = 'cantidad';
        rows.forEach(row => App.addConfigRow(row.table, row.material, row.quantity, 'cantidad', row.id));
        App.tableToText();
        const pending = Array.isArray(concept.ldhPendingStockMaterials)
            ? concept.ldhPendingStockMaterials.filter(value => typeof value === 'string') : [];
        draftStatus.textContent = 'Despiece de Fusion cargado. Revisa los materiales y pulsa Guardar Concepto.' +
            (pending.length ? ' Pendientes de Stock en Fusion: ' + pending.join(', ') + '.' : '');
        if(select.dataset.fusionCutGeometry){
            const verified=JSON.parse(select.dataset.fusionCutGeometry);
            const count=Object.values(verified).flat().reduce((n,g)=>n+g.qty,0);
            const total=Object.values(concept.cutsV1||{}).flat().reduce((n,g)=>n+g.qty,0);
            draftStatus.textContent+=' Extremos geométricos: '+count+' de '+total+' tramos verificados. Los demás son solo para compra.';
        }
        draftStatus.textContent+=select.dataset.fusionAssemblyPreview?' · MINIATURA DE MONTAJE RECIBIDA Y VALIDADA.':' · SIN MINIATURA DE MONTAJE VÁLIDA.';
        nameInput.focus();
        return true;
    }


    return loadDraft;
}
export function makeApp(document){
  const App={state:{concepts:[],variableConceptsV1:[]},
    addConfigRow(tableId, name='', mm='', v='', stockMatId='') {
        const tbody = document.querySelector('#'+tableId+' tbody');
        const tr = document.createElement('tr');
        if(stockMatId) tr.dataset.stockMatId = stockMatId;

        tr.innerHTML = `
            <td>
              <div style="display:flex; gap:8px; align-items:center;">
                <input placeholder="Nombre (ej: Tubo 40)" style="flex:1; min-width:160px;">
                <button class="btn btn-chip" type="button" title="Elegir de Stock" onclick="App.openCfgStockModal(this.closest('tr'))">📦</button>
              </div>
              <div class="cfg-stock-pill" style="margin-top:6px; font-size:11px; opacity:.8;">${stockMatId ? 'Vinculado a Stock' : 'Sin vínculo a Stock'}</div>
            </td>
            <td><input placeholder="1000" style="width:80px"></td>
            <td><input placeholder="cantidad" style="width:80px"></td>
            <td><button class="btn btn-ghost" style="color:red; padding:4px" onclick="this.closest('tr').remove()">x</button></td>
        `;
        const [nameInput, mmInput, variableInput] = tr.querySelectorAll('input');
        nameInput.value = name;
        mmInput.value = mm;
        variableInput.value = v;
        tbody.appendChild(tr);

        // Si hay stockMatId, intenta enriquecer la pill con datos del material
        if(stockMatId) {
          try{ App._decorateCfgRowStockPill(tr); }catch(e){}
        } else {
          try{ App._autoLinkCfgRowByExactName(tr); }catch(e){}
        }
    },


    // Conversión bidireccional
    tableToText() {
        // Lineales
        const lRows = document.querySelectorAll('#cfgTblLines tbody tr');
        let lTxt = [];
        lRows.forEach(tr => {
            const inps = tr.querySelectorAll('input');
            if(inps[0].value) lTxt.push(`${inps[0].value}=${inps[1].value}*${inps[2].value || 'cantidad'}`);
        });
        document.getElementById('cfgTxtLines').value = lTxt.join('\n');

        // Unidades
        const uRows = document.querySelectorAll('#cfgTblUnits tbody tr');
        let uTxt = [];
        uRows.forEach(tr => {
            const inps = tr.querySelectorAll('input');
            if(inps[0].value) uTxt.push(`${inps[0].value}=${inps[1].value}*${inps[2].value || 'cantidad'}`);
        });
        document.getElementById('cfgTxtUnits').value = uTxt.join('\n');
    },


    _decorateCfgRowStockPill(tr){tr.querySelector('.cfg-stock-pill').textContent='Vínculo incluido en receta · Stock no consultado';},
    _autoLinkCfgRowByExactName(){},
  };return App;
}

// Memory-only plan manager. Identity, revision and logical order are distinct
// from SHA-256; trash retains objects for restoration until the draft closes.
const ASSET_MIB=1024**2, ASSET_MAX=100_000_000;
const PDF_MIME='application/pdf';
const assetHash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
function planName(value){
  const n=String(value??'').trim();
  if(!n||n.length>160||/[\x00-\x1f]/.test(n))throw Error('Nombre de plano no válido.');
  return n;
}
export class AssetDraft {
  constructor(bundle){
    this.files=new Map(bundle.files);
    this.recipe=bundle.manifest.recipe;
    this.model=bundle.manifest.model?structuredClone(bundle.manifest.model):null;
    this.active=bundle.manifest.plans.map(p=>structuredClone(p));
    this.trash=[];
    this.urls=new Map();
    this.closed=false;
  }
  ensureOpen(){if(this.closed)throw Error('El borrador ya está cerrado.');}
  find(id,list=this.active){this.ensureOpen();const p=list.find(p=>p.id===id);if(!p)throw Error('Plano no encontrado.');return p;}
  reorder(){this.active.forEach((p,i)=>p.order=i);}
  rename(id,name){this.find(id).name=planName(name);}
  move(id,delta){
    const p=this.find(id),i=this.active.indexOf(p),j=i+delta;
    if(![-1,1].includes(delta)||j<0||j>=this.active.length)return false;
    [this.active[i],this.active[j]]=[this.active[j],this.active[i]];this.reorder();return true;
  }
  remove(id){const p=this.find(id);this.active.splice(this.active.indexOf(p),1);this.trash.push(p);this.reorder();}
  restore(id){const p=this.find(id,this.trash);this.trash.splice(this.trash.indexOf(p),1);this.active.splice(Math.min(p.order,this.active.length),0,p);this.reorder();}
  async addPdf(file){
    this.ensureOpen();
    if(!file||!Number.isSafeInteger(file.size)||file.size<6||file.size>12*ASSET_MIB)throw Error('El PDF debe ocupar entre 6 bytes y 12 MiB.');
    const name=planName(String(file.name||'').replace(/\.pdf$/i,''));
    const bytes=new Uint8Array(await file.arrayBuffer());
    if(bytes.length!==file.size||String.fromCharCode(...bytes.slice(0,5))!=='%PDF-')throw Error('El archivo no es un PDF válido.');
    const sha256=await assetHash(bytes);
    this.ensureOpen();
    const retained=[...this.active,...this.trash];
    if(retained.length>=12)throw Error('Máximo de 12 planos, incluida la papelera.');
    if(retained.reduce((n,p)=>n+p.asset.size,0)+bytes.length>40*ASSET_MIB)throw Error('Los planos superan 40 MiB.');
    const prior=this.files.get(sha256);
    if(prior&&prior.length!==bytes.length)throw Error('Conflicto de contenido.');
    if(!prior&&[...this.files.values()].reduce((n,b)=>n+b.length,0)+bytes.length>ASSET_MAX)throw Error('El paquete supera 100 MB.');
    if(!prior)this.files.set(sha256,bytes);
    const id=crypto.randomUUID().replace(/-/g,'');
    const p={id,name,revision:1,order:this.active.length,asset:{sha256,size:bytes.length,mime:PDF_MIME}};
    this.active.push(p);return p;
  }
  pdfUrl(id){
    const p=this.find(id),hash=p.asset.sha256;
    if(!this.urls.has(hash))this.urls.set(hash,URL.createObjectURL(new Blob([this.files.get(hash)],{type:PDF_MIME})));
    return this.urls.get(hash);
  }
  dispose(){
    if(this.closed)return;
    for(const url of this.urls.values())URL.revokeObjectURL(url);
    this.urls.clear();this.files.clear();this.active=[];this.trash=[];this.model=null;this.closed=true;
  }
}

import {receiveDraft,acknowledgeDraft} from './draft-receiver.mjs';
import {validateRecipe} from './recipe-validation.mjs';

// The same draft path can later be wired to the authenticated application.
// Receive and verify all objects first; never persist or acknowledge early.
export async function receiveIntoEditor(props,{load,render}){
  const bundle=await receiveDraft(props);
  const validated=validateRecipe(bundle.recipe);
  const draft=new AssetDraft(bundle);
  try{
    if(!await load(bundle.recipe,validated))throw Error('Carga del editor cancelada.');
    await render(draft,validated);
    await acknowledgeDraft(props);
    return draft;
  }catch(error){draft.dispose();throw error;}
}

function clearTables(doc){for(const id of ['cfgTblLines','cfgTblUnits'])doc.querySelector('#'+id+' tbody').replaceChildren();}
function freezeTables(doc){
  for(const node of doc.querySelectorAll('#cfgTblLines tbody input,#cfgTblUnits tbody input'))node.readOnly=true;
  for(const node of doc.querySelectorAll('#cfgTblLines tbody button,#cfgTblUnits tbody button')){node.disabled=true;node.removeAttribute('onclick');}
}
export function attachLocalEditor(doc,win){
  const get=id=>doc.getElementById(id);
  const App=makeApp(doc);
  get('cfgListSel').addEventListener('change',()=>clearTables(doc));
  const loader=makeLoader(win,doc,App);
  // Only for the isolated harness: real compound validator, read-only model selector.
  win.LDH_VariableConceptConfigV2={
    loadFusionDraft(data){
      get('pilotCompound').hidden=false;
      get('cfgName').value=data.name;get('cfgVars').value='cantidad';
      const select=get('pilotPart');select.replaceChildren();
      for(const [i,p] of data.parts.entries()){
        const opt=doc.createElement('option');opt.value=String(i);opt.textContent=p.name;select.append(opt);
      }
      const show=()=>{
        clearTables(doc);
        const recipe=data.parts[Number(select.value)||0].recipe;
        for(const [kind,id] of [['lines','cfgTblLines'],['units','cfgTblUnits']]){
          for(const row of recipe[kind]){
            const [material,rhs]=row.split('=');const [quantity,variable]=rhs.split('*');
            App.addConfigRow(id,material,quantity,variable,recipe.stockLinks?.[kind]?.[material]||'');
          }
        }
        App.tableToText();freezeTables(doc);
        get('cfgFusionDraftStatus').textContent='Borrador compuesto validado · '+data.parts.length+' modelos. Revisión por partida; edición y guardado no activos.';
      };
      select.addEventListener('change',show);show();return true;
    }
  };
  return payload=>{
    const accepted=loader(payload);
    if(accepted!==false){
      freezeTables(doc);
      if(!payload.fusionCompoundV1){
        const status=get('cfgFusionDraftStatus');
        status.textContent=status.textContent.replace('Revisa los materiales y pulsa Guardar Concepto.','Borrador temporal. Guardado desactivado.');
      }
    }
    return accepted;
  };
}

function mountPlans(draft,doc,win){
  const get=id=>doc.getElementById(id),make=(tag,txt,className)=>{const e=doc.createElement(tag);e.textContent=txt;if(className)e.className=className;return e;};
  const notify=msg=>{get('conceptPlanProgress').textContent=msg;};
  const action=(title,fn)=>{
    const b=make('button',title,'btn btn-ghost');b.type='button';
    b.addEventListener('click',()=>{try{fn();draw();}catch(e){notify(e.message);}});return b;
  };
  const renderRows=(list,target,trash=false)=>{
    target.replaceChildren();
    if(!list.length){target.append(make('div',trash?'Papelera vacía.':'Sin planos vinculados.','ldh-plan-empty'));return;}
    for(const [i,p] of list.entries()){
      const row=make('div','','ldh-plan-row'),desc=make('div',''),name=make('div',p.name,'ldh-plan-name pilot-plan-name');
      desc.append(name,make('div','Revisión '+p.revision+' · '+(p.asset.size/1024).toFixed(1)+' KiB','ldh-plan-meta'));
      const actions=make('div','','ldh-plan-actions');
      if(trash)actions.append(action('Restaurar',()=>draft.restore(p.id)));
      else{
        const open=make('a','Abrir PDF','btn btn-ghost');open.href=draft.pdfUrl(p.id);open.target='_blank';open.rel='noopener noreferrer';
        const rename=action('Renombrar',()=>{const n=win.prompt('Nombre visible del plano:',p.name);if(n!==null)draft.rename(p.id,n);});
        const up=action('↑',()=>draft.move(p.id,-1)),down=action('↓',()=>draft.move(p.id,1));up.disabled=i===0;down.disabled=i===list.length-1;
        actions.append(open,rename,up,down,action('Quitar',()=>draft.remove(p.id)));
      }
      row.append(desc,actions);target.append(row);
    }
  };
  function draw(){
    get('conceptPlanCount').textContent=draft.active.length+' planos';
    get('conceptPlanTrashCount').textContent='('+draft.trash.length+')';
    get('conceptPlanStatus').textContent='Planos recibidos · borrador temporal, sin guardado.';
    renderRows(draft.active,get('conceptPlanList'));renderRows(draft.trash,get('conceptPlanTrashList'),true);
    get('pilotModelStatus').textContent=draft.model?draft.model.name+' · '+(draft.model.asset.size/1024**2).toFixed(2)+' MiB · verificado. Visor pendiente de integración.':'No incluido.';
  }
  const input=get('pilotPdfFile');input.disabled=false;
  input.addEventListener('change',async()=>{
    const file=input.files[0];if(!file)return;input.disabled=true;
    try{await draft.addPdf(file);draw();notify('PDF incorporado al borrador temporal.');}
    catch(e){notify(e.message);}finally{input.value='';input.disabled=false;}
  });
  draw();win.addEventListener('pagehide',()=>draft.dispose(),{once:true});
}

async function start(){
  const status=document.getElementById('pilotStatus');
  if(location.hostname!=='127.0.0.1'){status.textContent='Solo se permite la prueba en el equipo local.';status.className='error';return;}
  const hash=new URLSearchParams(location.hash.slice(1));history.replaceState(null,'',location.pathname);
  const props={nonce:hash.get('nonce'),port:Number(hash.get('port')),signal:AbortSignal.timeout(600_000)};
  try{
    await receiveIntoEditor(props,{load:attachLocalEditor(document,window),render:draft=>mountPlans(draft,document,window)});
    status.textContent='Paquete recibido y validado en Configuración. Transferencia cerrada; no guardado en la nube.';status.className='ok';
  }catch(error){
    status.textContent='Recepción no confirmada: '+error.message+'. Repite el envío desde Fusion.';status.className='error';
    document.getElementById('pilotPdfFile').disabled=true;
    for(const id of ['conceptPlanList','conceptPlanTrashList'])document.getElementById(id).replaceChildren();
    document.getElementById('conceptPlanCount').textContent='0 planos';
    document.getElementById('conceptPlanTrashCount').textContent='(0)';
    document.getElementById('conceptPlanStatus').textContent='Sin recepción confirmada.';
    document.getElementById('pilotModelStatus').textContent='Sin recepción confirmada.';
  }
}
if(typeof document!=='undefined')start();
