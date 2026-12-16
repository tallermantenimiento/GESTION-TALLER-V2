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
