// Real LDH Configuration R1: temporary assets, existing editor, no cloud writes.
import {receiveDraft,acknowledgeDraft} from './generated/draft-receiver.mjs';
import {validateRecipe} from './generated/recipe-validation.mjs';
import {AssetDraft} from './assets.mjs';

export async function receiveIntoConfiguration(props,{load,render,receive=receiveDraft,ack=acknowledgeDraft}) {
  const bundle=await receive(props);
  const validated=validateRecipe(bundle.recipe);
  const draft=new AssetDraft(bundle);
  try {
    // Call the loader from configuracion.html, not the generated pilot copy.
    if(await load(bundle.recipe,validated)!==true)throw Error('El editor no aceptó el borrador.');
    await render(draft,validated);
    await ack(props);
    return draft;
  }catch(error){draft.dispose();throw error;}
}

const elt=(doc,tag,text='',cls='')=>{
  const e=doc.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e;
};
function button(doc,label,action){
  const b=elt(doc,'button',label,'btn btn-ghost');b.type='button';b.addEventListener('click',action);return b;
}
export function mountCommonPlans(draft,validated,doc,win) {
  const get=id=>doc.getElementById(id);
  const manager=get('conceptPlanManager');
  if(!manager)throw Error('Apartado Planos del concepto no disponible.');
  if(validated.kind==='compound'){
    const panel=get('ldhVariableConceptPanel');
    if(!panel)throw Error('Editor de conceptos compuestos no disponible.');
    panel.append(manager);
  }
  // Existing plan manager UI; don't call its Firestore methods.
  manager.querySelector('.ldh-plan-upload')?.remove();
  for(const node of manager.querySelectorAll('.ldh-plan-status:not([id])'))node.remove();
  const upload=elt(doc,'div','','ldh-plan-upload');
  const label=elt(doc,'label','Añadir PDF desde este equipo');
  const file=elt(doc,'input');file.id='commonDraftPdfFile';file.type='file';file.accept='.pdf,application/pdf';label.append(file);upload.append(label);
  const progress=get('conceptPlanProgress');
  progress.style.display='block';progress.setAttribute('role','status');progress.before(upload);
  const model=elt(doc,'section','','ldh-plan-manager');
  const modelStatus=elt(doc,'p',draft.model?draft.model.name+' · '+(draft.model.asset.size/1024**2).toFixed(2)+' MiB · integridad verificada':'No incluido.');
  modelStatus.id='commonDraftModelStatus';
  const viewer=button(doc,'VER 3D',()=>{});viewer.disabled=true;
  viewer.title='Visor ESKALA pendiente de integración';
  model.append(elt(doc,'h3','Modelo 3D del concepto'),modelStatus,viewer);manager.append(model);
  const notify=msg=>{progress.textContent=msg;};
  const action=(title,fn)=>{
    return button(doc,title,()=>{try{fn();draw();}catch(e){notify(e.message);}});
  };
  function renderRows(rows,target,trash=false){
    target.replaceChildren();
    if(!rows.length){target.append(elt(doc,'div',trash?'Papelera vacía.':'Sin planos vinculados.','ldh-plan-empty'));return;}
    rows.forEach((p,i)=>{
      const row=elt(doc,'div','','ldh-plan-row'),desc=elt(doc,'div'),actions=elt(doc,'div','','ldh-plan-actions');
      desc.append(elt(doc,'div',p.name,'ldh-plan-name'),elt(doc,'div','Revisión '+p.revision+' · '+(p.asset.size/1024).toFixed(1)+' KiB','ldh-plan-meta'));
      if(trash)actions.append(action('Restaurar',()=>draft.restore(p.id)));
      else{
        const open=elt(doc,'a','Abrir / imprimir PDF','btn btn-ghost');open.href=draft.pdfUrl(p.id);open.target='_blank';open.rel='noopener noreferrer';
        const rename=action('Renombrar',()=>{const n=win.prompt('Nombre visible del plano:',p.name);if(n!==null)draft.rename(p.id,n);});
        const up=action('↑',()=>draft.move(p.id,-1)),down=action('↓',()=>draft.move(p.id,1));
        up.disabled=i===0;down.disabled=i===rows.length-1;
        actions.append(open,rename,up,down,action('Quitar',()=>draft.remove(p.id)));
      }
      row.append(desc,actions);target.append(row);
    });
  }
  function draw(){
    get('conceptPlanCount').textContent=draft.active.length+' planos';
    get('conceptPlanTrashCount').textContent='('+draft.trash.length+')';
    get('conceptPlanStatus').textContent='Planos del borrador · sin guardar en la nube.';
    renderRows(draft.active,get('conceptPlanList'));
    renderRows(draft.trash,get('conceptPlanTrashList'),true);
  }
  file.addEventListener('change',async()=>{
    const chosen=file.files[0];if(!chosen)return;file.disabled=true;
    try{await draft.addPdf(chosen);draw();notify('PDF incorporado al borrador temporal.');}
    catch(e){notify(e.message);}finally{file.value='';file.disabled=false;}
  });
  draw();win.addEventListener('pagehide',()=>draft.dispose(),{once:true});
}

function freezeEditor(doc) {
  // Review only until the common storage can persist recipe + assets together.
  // Allow the real compound editor to switch between imported models.
  for(const node of doc.querySelectorAll('button,input,textarea,select,a,summary')){
    if(node.closest('#conceptPlanManager'))continue;
    if(node.closest('#ldhVcParts') && /^LDH_VariableConceptConfigV2\.selectPart\(\d+\)$/.test(node.getAttribute('onclick')||''))continue;
    if(node.tagName==='A'){node.removeAttribute('href');node.tabIndex=-1;node.setAttribute('aria-disabled','true');}
    else if(node.tagName==='SUMMARY'){node.parentElement?.setAttribute('inert','');}
    else if(node.tagName==='INPUT'||node.tagName==='TEXTAREA'){node.readOnly=true;node.disabled=true;}
    else node.disabled=true;
  }
}
function hideCloudUI(doc){
  doc.getElementById('ldhConfigSyncSession')?.closest('section')?.remove();
  doc.getElementById('ldhAiApiSettingsR1')?.remove();
  const manager=doc.getElementById('conceptPlanManager');
  if(manager)manager.setAttribute('inert','');
}
export async function startCommonPreview(doc,win) {
  if(!win.__LDH_COMMON_PREVIEW_R1||win.location.hostname!=='127.0.0.1'||win.location.protocol!=='http:'||
    doc.documentElement.dataset.ldhCommonPreview!=='1')throw Error('Recepción reservada al servidor local de desarrollo.');
  // Consume the fragment without persisting it and before any request.
  const hash=new URLSearchParams(win.location.hash.slice(1));
  win.history.replaceState(null,'',win.location.pathname+win.location.search);
  if(doc.readyState==='loading')await new Promise(resolve=>doc.addEventListener('DOMContentLoaded',resolve,{once:true}));
  // App.init and real variable editor boot on DOMContentLoaded.
  const deadline=Date.now()+10000;
  while(!doc.getElementById('ldhVariableConceptPanel')&&Date.now()<deadline)await new Promise(r=>setTimeout(r,30));
  const view=doc.getElementById('view-config'),notice=elt(doc,'section','','card');
  const status=elt(doc,'p','Comprobando paquete de Fusion…');status.id='commonDraftReceiveStatus';status.setAttribute('role','status');
  notice.append(elt(doc,'strong','LDH · CONFIGURACIÓN DE DESARROLLO'),status,elt(doc,'p','Sesión local aislada. El catálogo real, Stock y guardado no están conectados.'));
  view.prepend(notice);hideCloudUI(doc);freezeEditor(doc);
  // Re-rendering a real compound model recreates its controls.
  const observer=new win.MutationObserver(()=>freezeEditor(doc));
  observer.observe(view,{subtree:true,childList:true});
  win.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
  try {
    if(typeof win.LDHCommonR1LoadRecipe!=='function'||!win.App?.state||!doc.getElementById('ldhVariableConceptPanel'))throw Error('El editor real de Configuración no ha arrancado.');
    await receiveIntoConfiguration({nonce:hash.get('nonce'),port:Number(hash.get('port')),signal:AbortSignal.timeout(600_000)},{
      load:win.LDHCommonR1LoadRecipe,
      render:(draft,v)=>{
        mountCommonPlans(draft,v,doc,win);
        const recipeStatus=doc.getElementById(v.kind==='compound'?'ldhVcStatus':'cfgFusionDraftStatus');
        if(recipeStatus)recipeStatus.textContent=recipeStatus.textContent.replace('Revisa los materiales y pulsa Guardar Concepto.','Guardado desactivado.').replace('Revisa las recetas y pulsa Finalizar diseño.','Revisión local de las recetas.');
        freezeEditor(doc);
      }
    });
    doc.getElementById('conceptPlanManager').removeAttribute('inert');
    status.textContent='Paquete recibido y validado en Configuración LDH. Transferencia cerrada; no guardado en la nube.';
  }catch(error){
    status.textContent='Recepción no confirmada: '+error.message+'. Repite el envío desde Fusion.';
    const manager=doc.getElementById('conceptPlanManager');if(manager)manager.setAttribute('inert','');
    for(const id of ['conceptPlanList','conceptPlanTrashList'])doc.getElementById(id)?.replaceChildren();
    if(doc.getElementById('conceptPlanCount'))doc.getElementById('conceptPlanCount').textContent='0 planos';
    if(doc.getElementById('conceptPlanTrashCount'))doc.getElementById('conceptPlanTrashCount').textContent='(0)';
  }finally{doc.body.removeAttribute('inert');}
}
