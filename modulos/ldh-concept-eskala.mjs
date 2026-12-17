// LDH · concept/ESKALA reference adapter, R1. Only references to already published
// models. No uploads, new public designs, credentials, or change of permissions.
const BASE='https://romanfreebiker.github.io/fusion-vr-studio/';
const KEY='eskalaModelV1';
export function validModelId(id){
  return typeof id==='string' && /^[a-zA-Z0-9_-]{1,200}$/.test(id);
}
export function normalizeCatalog(raw){
  if(!Array.isArray(raw?.modelos))throw Error('Catálogo ESKALA no válido.');
  const result=[],seen=new Set();
  for(const item of raw.modelos){
    if(!validModelId(item?.id)||typeof item.nombre!=='string'||!item.nombre.trim()||
       typeof item.archivo!=='string'||!/^modelos\/[a-zA-Z0-9_-]+\.glb$/i.test(item.archivo)||seen.has(item.id))continue;
    seen.add(item.id);result.push({id:item.id,name:item.nombre.trim().slice(0,200)});
  }
  return result.sort((a,b)=>a.name.localeCompare(b.name,'es',{sensitivity:'base'}));
}
export function reference(row){
  if(!validModelId(row?.id)||typeof row.name!=='string'||!row.name.trim()||row.name.length>200)throw Error('Diseño no válido.');
  return {version:1,provider:'eskala-catalog',id:row.id,name:row.name};
}
export function readReference(c){
  const r=c?.[KEY];
  if(r?.version!==1||r.provider!=='eskala-catalog')return null;
  try{return reference(r)}catch{return null;}
}
export function viewerURL(r){
  const ref=reference(r);
  const url=new URL('visor.html',BASE);
  url.searchParams.set('modo','presentacion');url.searchParams.set('diseno',ref.id);
  return url.href;
}
export function updateReference(record,ref,now=Date.now(),variable=false){
  if(!record||typeof record!=='object')throw Error('Concepto no disponible.');
  const next={...record};
  if(ref)next[KEY]=reference(ref); else delete next[KEY];
  next._ldhUpdatedAtMs=Math.max(now,Number(record._ldhUpdatedAtMs||record.updatedAtMs||0)+1);
  if(variable)next.updatedAtMs=next._ldhUpdatedAtMs;
  return next;
}
function canonical(value){
  if(Array.isArray(value))return value.map(canonical);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
  return value;
}
export function sameRecord(a,b){return !!a&&!!b&&JSON.stringify(canonical(a))===JSON.stringify(canonical(b));}

function make(tag,text,className){
  const el=document.createElement(tag);if(text)el.textContent=text;if(className)el.className=className;return el;
}
function makeButton(label,cls='btn btn-ghost'){
  const b=make('button',label,cls);b.type='button';return b;
}
const current=(mode)=>{
  const selector=document.getElementById(mode==='standard'?'cfgListSel':'ldhVcSaved');
  if(!selector?.value)return null; // Never infer identity from typed name.
  const list=mode==='standard'?window.App?.state?.concepts:window.App?.state?.variableConceptsV1;
  return (list||[]).find(c=>c&&(mode==='standard'?c.name:c.id)===selector.value)||null;
};
function ready(){
  return !!window.__FIREBASE__?.auth?.currentUser&&!!window.LDH_CFG_CATALOG_PROTECTED_R1?.isVerified();
}
let inProgress=false;
async function catalog(){
  const url=new URL('catalogo.json',BASE);url.searchParams.set('refresh',Date.now().toString());
  const r=await fetch(url,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error('ESKALA no responde (HTTP '+r.status+').');
  return normalizeCatalog(await r.json());
}
function choose(rows,target){
  return new Promise(resolve=>{
    const dlg=make('dialog');dlg.style.cssText='max-width:min(620px,90vw);width:100%;padding:20px;border-radius:12px;border:1px solid #527599;background:#101d31;color:#f1f5f9;';
    const title=make('h3','Vincular diseño existente de ESKALA');
    const note=make('p','Concepto: '+target.name+' · Solo diseños que ya están publicados en ESKALA. No se copia ni modifica el archivo.');
    const sel=make('select');sel.style.cssText='width:100%;margin:8px 0;padding:10px;';sel.setAttribute('aria-label','Diseño de ESKALA');
    const placeholder=make('option','— Selecciona un diseño —');placeholder.value='';sel.append(placeholder);
    for(const row of rows){const o=make('option',row.name);o.value=row.id;sel.append(o);}
    const previous=readReference(target);
    if(previous&&rows.some(r=>r.id===previous.id))sel.value=previous.id;
    const actions=make('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:12px';
    const preview=makeButton('VER 3D'),save=makeButton('Vincular','btn btn-primary'),cancel=makeButton('Cancelar');
    function refresh(){preview.disabled=save.disabled=!sel.value;}
    sel.addEventListener('change',refresh);refresh();
    preview.onclick=()=>{const row=rows.find(r=>r.id===sel.value);if(row)window.open(viewerURL(row),'_blank','noopener,noreferrer');};
    save.onclick=()=>{const row=rows.find(r=>r.id===sel.value);if(row)dlg.close(row.id);};
    cancel.onclick=()=>dlg.close('');
    actions.append(preview,save,cancel);dlg.append(title,note,sel,actions);
    dlg.addEventListener('close',()=>{const row=rows.find(r=>r.id===dlg.returnValue)||null;dlg.remove();resolve(row);},{once:true});
    document.body.append(dlg);dlg.showModal();
  });
}
async function persist(mode,target,ref){
  if(!ready())throw Error('La nube no está verificada. No se ha modificado el concepto.');
  const actual=current(mode);
  if(!sameRecord(actual,target))throw Error('El concepto cambió o dejó de estar seleccionado. Repite la vinculación.');
  if(mode==='standard'){
    await window.LDH_CFG_CATALOG_PROTECTED_R1.setEskalaReference(target,ref);
    return 'Vínculo confirmado en el catálogo protegido.';
  }
  // Existing variable editor checks the stored record and applies only this metadata,
  // never captures or saves material changes from the open form.
  window.LDH_VariableConceptConfigV2.setEskalaReference(target,ref);
  return 'Vínculo guardado en este equipo. Sincronización habitual de LDH pendiente de confirmar.';
}
function install(mode,anchor){
  const id='ldhConceptEskala_'+mode;if(document.getElementById(id))return;
  const panel=make('section','','ldh-plan-manager');panel.id=id;
  const title=make('h3','Diseño 3D del concepto');
  const label=make('p','','ldh-plan-status');label.setAttribute('role','status');
  const actions=make('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
  const open=makeButton('VER 3D','btn btn-primary'),link=makeButton('Vincular desde ESKALA'),unlink=makeButton('Quitar vínculo');
  const info=make('p','','ldh-plan-status');info.setAttribute('aria-live','polite');
  function render(){
    const target=current(mode),ref=readReference(target);
    label.textContent=!target?'Guarda o selecciona un concepto existente.':ref?'Diseño vinculado: '+ref.name:'Sin diseño 3D vinculado.';
    open.disabled=!ref;
    link.disabled=inProgress||!target||!ready();
    unlink.disabled=inProgress||!ref||!ready();
  }
  open.onclick=()=>{const ref=readReference(current(mode));if(ref)window.open(viewerURL(ref),'_blank','noopener,noreferrer');};
  async function change(remove){
    if(inProgress||!ready())return;
    const target=current(mode);if(!target)return;
    const snapshot=JSON.parse(JSON.stringify(target));
    inProgress=true;render();info.textContent=remove?'Comprobando vínculo…':'Consultando diseños publicados en ESKALA…';
    try{
      let row=null;
      if(remove){
        if(!confirm('¿Quitar solo el vínculo de «'+snapshot.name+'»? El diseño de ESKALA no se borrará.')){info.textContent='Sin cambios.';return;}
      }else{
        const rows=await catalog();if(!rows.length)throw Error('No hay diseños publicados disponibles.');
        row=await choose(rows,snapshot);if(!row){info.textContent='Sin cambios.';return;}
      }
      info.textContent='Guardando vínculo…';
      info.textContent=await persist(mode,snapshot,row?reference(row):null);
    }catch(error){info.textContent=String(error?.message||error);}
    finally{inProgress=false;render();}
  }
  link.onclick=()=>change(false);unlink.onclick=()=>change(true);
  actions.append(open,link,unlink);panel.append(title,label,actions,info);
  anchor.insertAdjacentElement('afterend',panel);
  // Re-render when the selected concept or its saved metadata changes. No
  // background database reads and no timer writes.
  const selector=document.getElementById(mode==='standard'?'cfgListSel':'ldhVcSaved');
  const refresh=()=>{render();};
  selector?.addEventListener('change',()=>{info.textContent='';setTimeout(refresh,0);});
  for(const event of ['ldh:concept-saved','ldh:variable-concept-saved','ldh:catalog-verified','ldh:concept-deletions-changed'])window.addEventListener(event,()=>setTimeout(refresh,0));
  const observer=new MutationObserver(()=>refresh());if(selector)observer.observe(selector,{childList:true});
  // Auth readiness can change without selection events.
  setInterval(()=>{if(panel.isConnected&&!inProgress)render();},1200);
  render();
}
function boot(){
  if(!window.App?.state)return;
  const a=document.getElementById('conceptPlanManager');if(a)install('standard',a);
  const b=document.getElementById('ldhVcStatus')?.parentElement;if(b)install('variable',b);
}
if(typeof window!=='undefined'){
  window.LDHConceptEskalaR1={updateReference,sameRecord,readReference};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
  // Existing variable panel is created asynchronously by its own loader.
  let attempts=0;const timer=setInterval(()=>{boot();if(++attempts>100||document.getElementById('ldhConceptEskala_variable'))clearInterval(timer);},200);
}
