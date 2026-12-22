/* LDH — private file references, never uploads or public URLs. */
(() => {
 'use strict';
 const hash=/^[a-f0-9]{64}$/;
 function normalize(ref) {
   if(!ref||ref.version!==1||typeof ref.folder!=='string'||!/^lote-[a-f0-9]{64}$/.test(ref.folder)||!Array.isArray(ref.assets)||ref.assets.length<1||ref.assets.length>13) throw Error('Referencia Drive no válida.');
   let models=0,total=0;const seen=new Set(),assets=[];
   for(const a of ref.assets){
     const isModel=a?.kind==='model',isPdf=a?.kind==='pdf';
     if(!(isModel||isPdf)||typeof a.name!=='string'||!a.name.trim()||a.name.length>160||/[\x00-\x1f]/.test(a.name)||typeof a.sha256!=='string'||!hash.test(a.sha256)||!Number.isSafeInteger(a.size)||a.size<1||a.size>(isModel?75:12)*1024**2)throw Error('Archivo Drive no válido.');
     const exact=isModel?'modelo-'+a.sha256+'.glb':null;
     if(typeof a.file!=='string'||(isModel?a.file!==exact:!new RegExp('^plano-(0[1-9]|1[0-2])-'+a.sha256+'\\.pdf$').test(a.file))||seen.has(a.file))throw Error('Nombre de archivo Drive no válido.');
     if(isModel&&++models>1)throw Error('Solo un modelo por concepto.');
     total+=a.size;if(total>100_000_000)throw Error('Referencia demasiado grande.');
     seen.add(a.file);assets.push({kind:a.kind,name:a.name,file:a.file,sha256:a.sha256,size:a.size});
   }
   return {version:1,folder:ref.folder,assets};
 }
 const get=id=>document.getElementById(id);
 function current(mode){
   try{
     if(mode==='variable')return window.LDH_VariableConceptConfigV2?.getDriveLocalDraft()||null;
     const s=get('cfgListSel');
     if(s?.dataset.fusionDraft==='true'&&s.dataset.fusionDriveLocal)return normalize(JSON.parse(s.dataset.fusionDriveLocal));
     return window.App?.state?.concepts?.find(c=>c?.name===s?.value)?.driveLocalV1||null;
   }catch{return null;}
 }
 function url(ref,asset){
   const u=new URL(asset.kind==='model'?'eskala-drive/visor-ldh.html':'ldh-drive-pdf.html',location.href);
   u.hash=encodeURIComponent(JSON.stringify({version:1,folder:ref.folder,assets:[asset]}));return u.href;
 }
 function mount(mode){
   const anchor=get(mode==='variable'?'ldhVcStatus':'cfgFusionDraftStatus');
   if(!anchor||get('ldhDrivePanel-'+mode))return;
   const panel=document.createElement('section');panel.id='ldhDrivePanel-'+mode;panel.className='ldh-plan-manager';panel.hidden=true;panel.style.display='none';anchor.after(panel);
   let last=null;
   function draw(){
     if(!panel.isConnected){clearInterval(timer);return;}
     let ref;
     try{ref=normalize(current(mode));}catch{panel.hidden=true;panel.style.display='none';return;}
     const sig=JSON.stringify(ref);if(sig===last&&!panel.hidden)return;last=sig;
     panel.hidden=false;panel.style.display='block';panel.replaceChildren();
     const title=document.createElement('h3');title.textContent='Diseño y planos · Drive privado';panel.append(title);
     const text=document.createElement('p');text.textContent='Los archivos permanecen en LDH_ESKALA. Abre desde la carpeta sincronizada o autoriza Google Drive en el visor.';panel.append(text);
     for(const a of ref.assets){
       const row=document.createElement('div');row.className='ldh-plan-row';const label=document.createElement('span');label.textContent=a.name;const link=document.createElement('a');link.className='btn btn-ghost';link.textContent=a.kind==='model'?'VER 3D':'Abrir / imprimir PDF';link.href=url(ref,a);link.target='_blank';link.rel='noopener noreferrer';row.append(label,link);panel.append(row);
     }
   }
   const timer=setInterval(draw,1000);draw();
 }
 window.LDHDriveLocalV1={normalize};
 // Only mount in Configuración, not in the standalone file readers.
 if(location.pathname.endsWith('/configuracion.html')){
   const boot=()=>{mount('standard');mount('variable');};
   document.addEventListener('DOMContentLoaded',boot);setInterval(boot,1500);
 }
})();
