/* LDH Fusion Add-ins R2. Local file access only, explicit writes with backup. */
(() => {
'use strict';
const $=id=>document.getElementById(id);
const DB='ldh-fusion-addins-r1', STORE='versions', FORMAT='LDH-FUSION-ADDINS-R1';
const MAX_FILES=500, MAX_VERSION=64*1024*1024, MAX_BACKUP=180*1024*1024;
const enc=new TextEncoder();
let db, rows=[], selected=[], busy=false;
const norm=s=>String(s).trim().toLocaleLowerCase('es');
const key=(name,ver)=>JSON.stringify([norm(name),norm(ver)]);
const size=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
const safeLabel=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.trim().length<=max&&!/[\x00-\x1f\x7f]/.test(s);
function safePath(p){return typeof p==='string'&&p.length>0&&p.length<=250&&!/[\x00-\x1f\x7f\\:*?"<>|]/.test(p)&&p.split('/').every(x=>x&&x!=='.'&&x!=='..'&&!/[. ]$/.test(x)&&!/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(x));}
function validate(r){
 if(!r||!safeLabel(r.name,80)||!safeLabel(r.version,40)||typeof r.notes!=='string'||r.notes.length>2000||typeof r.date!=='string'||!Number.isFinite(Date.parse(r.date))||!Array.isArray(r.files)||!r.files.length||r.files.length>MAX_FILES)throw Error('Datos de versión inválidos.');
 const paths=new Set();let total=0;
 for(const f of r.files){if(!safePath(f.path)||!(f.blob instanceof Blob)||paths.has(norm(f.path)))throw Error('Ruta de archivo no válida o duplicada.');paths.add(norm(f.path));total+=f.blob.size;if(total>MAX_VERSION)throw Error('Máximo de 64 MB por versión.');}
 for(const p of paths)for(const part of p.split('/').slice(0,-1).map((_,i)=>p.split('/').slice(0,i+1).join('/')))if(paths.has(part))throw Error('Conflicto entre ruta y carpeta.');
 return {...r,id:key(r.name,r.version),name:r.name.trim(),version:r.version.trim(),active:r.active===true};
}
function openDB(){return new Promise((ok,no)=>{const req=indexedDB.open(DB,2);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'id'});if(!req.result.objectStoreNames.contains('settings'))req.result.createObjectStore('settings');};req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);req.onblocked=()=>no(Error('Cierra otras ventanas de Fusion Add-ins.'));});}
function readAll(){return new Promise((ok,no)=>{const t=db.transaction(STORE,'readonly'),r=t.objectStore(STORE).getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
function write(items,remove=[]){return new Promise((ok,no)=>{const t=db.transaction(STORE,'readwrite'),s=t.objectStore(STORE);try{for(const id of remove)s.delete(id);for(const r of items)s.put(r);}catch(e){t.abort();no(e);return;}t.oncomplete=()=>ok();t.onerror=()=>no(t.error||Error('No se pudo guardar.'));t.onabort=()=>no(t.error||Error('Operación cancelada.'));});}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
function btn(txt,fn,cls){const b=el('button',txt,cls);b.type='button';b.onclick=()=>task(fn);return b;}
function status(txt){$('status').textContent=txt;}
function lock(v){busy=v;for(const id of ['add','import','export','save'])$(id).disabled=v;}
async function task(fn){if(busy)return;lock(true);try{await fn();}catch(e){status(e?.message||'No se pudo completar la operación.');}finally{lock(false);}}
async function refresh(){rows=await readAll();render();renderInstalled();}
function activeFor(name){return rows.find(r=>norm(r.name)===norm(name)&&r.active);}
function render(){
 const groups=new Map();for(const r of rows){const n=norm(r.name);if(!groups.has(n))groups.set(n,[]);groups.get(n).push(r);}
 $('numApps').textContent=groups.size;$('numVersions').textContent=rows.length;$('numFiles').textContent=rows.reduce((n,r)=>n+r.files.length,0);
 $('knownNames').replaceChildren(...Array.from(groups.values(),g=>{const o=el('option');o.value=g[0].name;return o;}));
 const query=norm($('search').value),host=$('catalog');host.replaceChildren();
 for(const group of [...groups.values()].sort((a,b)=>a[0].name.localeCompare(b[0].name,'es'))){
  group.sort((a,b)=>Number(b.active)-Number(a.active)||b.version.localeCompare(a.version,'es',{numeric:true})||b.date.localeCompare(a.date));
  if(query&&!group.some(r=>norm(r.name+' '+r.version+' '+r.notes).includes(query)))continue;
  const main=group.find(r=>r.active)||group[0],card=el('article',undefined,'family'),top=el('div',undefined,'row spread'),title=el('div');
  title.append(el('h3',main.name),el('p',group.length+' versión(es) · '+main.files.length+' archivo(s) en '+main.version,'muted'));
  top.append(title,el('span',main.active?'Preferida: '+main.version:'Sin versión preferida','tag'+(main.active?' active':'')));card.append(top);
  const actions=el('div',undefined,'row');actions.append(btn('Descargar '+main.version,()=>downloadVersion(main),'green'),btn('Añadir versión',()=>openEditor(main.name)));card.append(actions);
  const versions=el('details');versions.append(el('summary','Versiones y archivos ('+group.length+')'));
  for(const r of group){
   const item=el('section',undefined,'version'),head=el('div',undefined,'row spread'),label=el('strong',r.version);
   head.append(label,el('span',r.active?'Preferida':new Date(r.date).toLocaleDateString('es-ES'),'tag'+(r.active?' active':'')));item.append(head,el('p',r.notes||'Sin notas.','muted'));
   const a=el('div',undefined,'row');a.append(btn('Descargar',()=>downloadVersion(r),'green'));if(!r.active)a.append(btn('Marcar preferida',async()=>{const current=await readAll();await write(current.filter(x=>norm(x.name)===norm(r.name)).map(x=>({...x,active:x.id===r.id})));await refresh();status('Versión preferida actualizada.');}));
   a.append(btn('Eliminar',async()=>{if(!confirm('¿Eliminar '+r.name+' '+r.version+' de esta biblioteca local?'))return;await write([], [r.id]);await refresh();status('Versión eliminada.');},'danger'));item.append(a);
   const detail=el('details');detail.append(el('summary','Archivos ('+r.files.length+')'));
   for(const f of r.files){const line=el('div',undefined,'file');line.append(el('span',f.path+' · '+size(f.blob.size)),btn('Descargar',()=>download(f.blob,f.path.split('/').pop())));detail.append(line);}
   item.append(detail);versions.append(item);
  }card.append(versions);host.append(card);
 }
 if(!host.children.length)host.append(el('div',rows.length?'No hay resultados para la búsqueda.':'Biblioteca vacía. Añade un complemento o importa una copia de seguridad.','empty'));
}
function openEditor(name=''){ $('form').reset();selected=[];$('name').value=name;$('editorError').textContent='';showFiles();$('editor').showModal();$('name').focus();}
function showFiles(){$('fileList').textContent=selected.length?selected.length+' archivo(s): '+selected.map(f=>f.path).join(', ').slice(0,500):'Ningún archivo seleccionado.';}
function addFiles(list,folder=false){
 try{const items=Array.from(list).map(f=>({path:folder?f.webkitRelativePath||f.name:f.name,blob:f}));const seen=new Set(selected.map(f=>norm(f.path)));for(const f of items){if(!safePath(f.path)||seen.has(norm(f.path)))throw Error('Archivo con ruta inválida o duplicada: '+f.path);seen.add(norm(f.path));}
 const next=[...selected,...items];if(next.length>MAX_FILES||next.reduce((n,f)=>n+f.blob.size,0)>MAX_VERSION)throw Error('Límite de 500 archivos o 64 MB por versión.');selected=next;$('editorError').textContent='';showFiles();}catch(e){$('editorError').textContent=e.message;}
}
function download(blob,name){const a=el('a');const u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);}
const crcTable=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
function crc32(bytes){let c=0xffffffff;for(const v of bytes)c=crcTable[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function block(n){const data=new Uint8Array(n),v=new DataView(data.buffer);return{data,u16:(o,x)=>v.setUint16(o,x,true),u32:(o,x)=>v.setUint32(o,x,true)};}
async function zip(files){
 const chunks=[],central=[];let offset=0,centralSize=0;
 for(const f of files){const name=enc.encode(f.path),data=new Uint8Array(await f.blob.arrayBuffer()),crc=crc32(data),h=block(30),c=block(46);
  h.u32(0,0x04034b50);h.u16(4,20);h.u16(6,0x800);h.u16(12,0x21);h.u32(14,crc);h.u32(18,data.length);h.u32(22,data.length);h.u16(26,name.length);
  c.u32(0,0x02014b50);c.u16(4,20);c.u16(6,20);c.u16(8,0x800);c.u16(14,0x21);c.u32(16,crc);c.u32(20,data.length);c.u32(24,data.length);c.u16(28,name.length);c.u32(42,offset);
  chunks.push(h.data,name,data);central.push(c.data,name);offset+=h.data.length+name.length+data.length;centralSize+=c.data.length+name.length;
 }
 const end=block(22);end.u32(0,0x06054b50);end.u16(8,files.length);end.u16(10,files.length);end.u32(12,centralSize);end.u32(16,offset);return new Blob([...chunks,...central,end.data],{type:'application/zip'});
}
async function downloadVersion(r){
 if(r.files.length===1){const f=r.files[0];download(f.blob,f.path.split('/').pop());return;}
 const filename=(r.name+'_'+r.version).replace(/[^\p{L}\p{N}._-]+/gu,'_')+'.zip';download(await zip(r.files),filename);
}
function toBase64(blob){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(blob);});}
function fromBase64(s){if(typeof s!=='string'||s.length>Math.ceil(MAX_VERSION/3)*4+4||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(s))throw Error('Archivo codificado inválido.');const bytes=atob(s);return new Blob([Uint8Array.from(bytes,c=>c.charCodeAt(0))]);}
async function exportBackup(){
 const list=await readAll();if(list.reduce((n,r)=>n+r.files.reduce((s,f)=>s+f.blob.size,0),0)>MAX_BACKUP*.7)throw Error('Copia demasiado grande. Descarga las versiones por separado.');
 const versions=[];for(const r of list){const files=[];for(const f of r.files)files.push({path:f.path,base64:await toBase64(f.blob)});versions.push({name:r.name,version:r.version,notes:r.notes,date:r.date,active:r.active,files});}
 download(new Blob([JSON.stringify({format:FORMAT,versions},null,2)],{type:'application/json'}),'LDH_FUSION_ADDINS_'+new Date().toISOString().slice(0,10)+'.json');status('Copia exportada.');
}
async function importBackup(file){
 if(!file)return;if(file.size>MAX_BACKUP)throw Error('Copia demasiado grande.');
 const obj=JSON.parse(await file.text());if(obj?.format!==FORMAT||!Array.isArray(obj.versions)||obj.versions.length>1000)throw Error('No es una copia válida de Fusion Add-ins.');
 const current=await readAll(),existing=new Set(current.map(r=>r.id)),activeNames=new Set(current.filter(r=>r.active).map(r=>norm(r.name))),incoming=[];let skipped=0;
 for(const r of obj.versions){if(!Array.isArray(r.files)||r.files.length>MAX_FILES)throw Error('Archivos inválidos.');let v=validate({...r,files:r.files.map(f=>({path:f.path,blob:fromBase64(f.base64)}))});if(existing.has(v.id)){skipped++;continue;}existing.add(v.id);if(v.active&&activeNames.has(norm(v.name)))v.active=false;if(v.active)activeNames.add(norm(v.name));incoming.push(v);}
 if(incoming.length&&!confirm('Importar '+incoming.length+' versión(es). Se conservarán todas las versiones existentes. ¿Continuar?'))return;
 await write(incoming);await refresh();status('Importadas: '+incoming.length+' · Existentes conservadas: '+skipped+'.');
}
$('form').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;lock(true);try{
 const r=validate({name:$('name').value,version:$('ver').value,notes:$('notes').value,date:new Date().toISOString(),active:false,files:selected});const current=await readAll();if(current.some(x=>x.id===r.id))throw Error('Esta versión ya existe. Usa otro número para conservar el histórico.');r.active=!current.some(x=>norm(x.name)===norm(r.name)&&x.active);await write([r]);$('editor').close();await refresh();status('Versión guardada.');}catch(e){$('editorError').textContent=e.message;}finally{lock(false);}});
$('add').onclick=()=>openEditor();$('cancel').onclick=()=>$('editor').close();$('pickFiles').onclick=()=>$('files').click();$('pickFolder').onclick=()=>$('folder').click();$('clearFiles').onclick=()=>{selected=[];$('files').value='';$('folder').value='';showFiles();};
$('files').onchange=e=>{addFiles(e.target.files);e.target.value='';};$('folder').onchange=e=>{addFiles(e.target.files,true);e.target.value='';};
$('search').oninput=render;$('export').onclick=()=>task(exportBackup);$('import').onclick=()=>$('backupFile').click();$('backupFile').onchange=e=>{const f=e.target.files[0];e.target.value='';task(()=>importBackup(f));};

let linkedRoot=null,installedApps=[],linkBusy=false;
const LINK_KEY='fusion-addins-root';
function linkStatus(message){$('linkStatus').textContent=message;}
function setting(mode,value){
 return new Promise((ok,no)=>{const t=db.transaction('settings',mode==='get'?'readonly':'readwrite'),s=t.objectStore('settings'),req=mode==='get'?s.get(LINK_KEY):mode==='put'?s.put(value,LINK_KEY):s.delete(LINK_KEY);t.oncomplete=()=>ok(req.result);t.onerror=()=>no(t.error||req.error);t.onabort=()=>no(t.error||Error('No se pudo guardar la vinculación.'));});
}
function controls(){
 const available=typeof window.showDirectoryPicker==='function'&&window.isSecureContext;
 $('linkRoot').disabled=linkBusy||!available;$('scanRoot').disabled=linkBusy||!linkedRoot;$('unlinkRoot').disabled=linkBusy||!linkedRoot;
 $('linkedBadge').textContent=linkedRoot?'Vinculada · '+linkedRoot.name:'Sin vincular';
 $('linkedBadge').className='tag'+(linkedRoot?' active':'');
}
async function linkTask(fn){if(linkBusy||busy)return;linkBusy=true;controls();try{await fn();}catch(e){linkStatus(e.name==='AbortError'?'Selección cancelada o carpeta bloqueada por Chrome. Prueba seleccionando la carpeta AddIns exacta.':e.message||'No se pudo acceder a la carpeta.');}finally{linkBusy=false;controls();}}
async function permission(handle,mode='read',ask=false){const opts={mode};if(await handle.queryPermission(opts)==='granted')return true;return ask&&(await handle.requestPermission(opts))==='granted';}
async function initLink(){
 controls();if(typeof window.showDirectoryPicker!=='function'){linkStatus('Este navegador no permite vincular carpetas. Utiliza Chrome o Edge de escritorio; la biblioteca manual sigue disponible.');return;}
 linkedRoot=await setting('get')||null;controls();
 if(linkedRoot){if(await permission(linkedRoot))await scan(false);else linkStatus('Carpeta recordada. Pulsa Actualizar lectura para autorizar el acceso de nuevo.');}
}
async function linkRoot(){
 // Called directly from the click; initial permission is read only.
 const dir=await window.showDirectoryPicker({id:'ldh-fusion-addins',mode:'read'});
 if(norm(dir.name)!=='addins')throw Error('Selecciona la carpeta AddIns, no una carpeta superior ni LDHconnect.');
 await setting('put',dir);linkedRoot=dir;installedApps=[];renderInstalled();await scan(false);
}
async function scan(ask){
 if(!linkedRoot)return;if(!await permission(linkedRoot,'read',ask)){installedApps=[];renderInstalled();linkStatus('Acceso de lectura no autorizado.');return;}
 const found=[];let ignored=0;
 for await(const [name,dir] of linkedRoot.entries()){
  if(dir.kind!=='directory'||!safePath(name)||name.includes('/'))continue;
  try{
   const mh=await dir.getFileHandle(name+'.manifest'),mf=await mh.getFile();
   if(mf.size>262144){ignored++;continue;}
   const m=JSON.parse(await mf.text());
   if(String(m.type).toLowerCase()!=='addin'){ignored++;continue;}
   let version=safeLabel(m.version,40)?m.version:'Sin versión';
   try{const py=await(await dir.getFileHandle(name+'.py')).getFile();if(py.size<=MAX_VERSION){const text=await py.slice(0,65536).text();const match=text.match(/^\s*VERSION\s*=\s*['"]([^'"\r\n]{1,40})['"]/m);if(match&&safeLabel(match[1],40))version=match[1];}}catch(e){if(e.name!=='NotFoundError')throw e;}
   found.push({name,version,manifestVersion:m.version||'',handle:dir});
  }catch(e){if(!['NotFoundError','SyntaxError','TypeMismatchError'].includes(e.name))throw e;ignored++;}
 }
 installedApps=found.sort((x,y)=>x.name.localeCompare(y.name,'es'));renderInstalled();
 linkStatus(found.length+' complemento(s) detectado(s).'+(ignored?' '+ignored+' carpeta(s) sin manifiesto de complemento válido.':'')+' Lectura realizada: '+new Date().toLocaleTimeString('es-ES')+'.');
}
async function snapshot(app){
 const files=[];let total=0;
 async function walk(dir,prefix='',depth=0){
  if(depth>32)throw Error('Estructura demasiado profunda; no se ha guardado una copia incompleta.');
  for await(const [name,h] of dir.entries()){
   const p=prefix+name;if(!safePath(p))throw Error('Ruta no compatible con la copia: '+p);
   if(h.kind==='directory'){await walk(h,p+'/',depth+1);continue;}
   const f=await h.getFile();total+=f.size;if(files.length>=MAX_FILES||total>MAX_VERSION)throw Error('El complemento supera el límite de copia (500 archivos / 64 MB). No se modificará nada.');
   // Copy actual bytes rather than keep a File backed by a mutable disk file.
   files.push({path:p,blob:new Blob([await f.arrayBuffer()])});
  }
 }
 await walk(app.handle);return validate({name:app.name,version:'Copia '+new Date().toISOString().replace(/[:.]/g,'-'),notes:'Copia de la instalación '+app.version+' antes de cambios. Archivos y subcarpetas con contenido.',date:new Date().toISOString(),active:false,files});
}
async function archiveInstalled(app){
 if(!await permission(app.handle,'read',true))throw Error('Permiso de lectura denegado.');
 const copy=await snapshot(app);const current=await readAll();copy.version=app.version;copy.id=key(copy.name,copy.version);copy.notes='Copia de la carpeta instalada en Fusion. Manifiesto '+app.manifestVersion+'.';
 if(current.some(r=>r.id===copy.id)){copy.version=app.version+' · '+new Date().toISOString().replace(/[:.]/g,'-');copy.version=copy.version.slice(0,40);copy.id=key(copy.name,copy.version);}
 if(current.some(r=>r.id===copy.id))throw Error('Ya se ha guardado esta copia.');
 copy.active=!current.some(r=>norm(r.name)===norm(copy.name)&&r.active);
 await write([validate(copy)]);await refresh();linkStatus('Copia de '+app.name+' guardada: '+copy.files.length+' archivos.');
}
// Only allow explicit, identified relative paths. No extraction/execution of archives.
function updateFiles(record,app){
 if(norm(record.name)!==norm(app.name))throw Error('La versión no pertenece al complemento seleccionado.');
 const files=validate(record).files.map(f=>({...f,path:f.path.startsWith(app.name+'/')?f.path.slice(app.name.length+1):f.path}));
 const clean=validate({...record,files}).files;
 if(clean.some(f=>/\.(zip|rar|7z)$/i.test(f.path)))throw Error('Importa la carpeta extraída, no un ZIP para aplicar directamente.');
 const py=app.name+'.py',manifest=app.name+'.manifest';
 if(!clean.some(f=>f.path===py)&&!clean.some(f=>f.path===manifest))throw Error('La versión debe incluir '+py+' o '+manifest+' con su nombre original.');
 return clean;
}
async function fileAt(root,path,create){
 const parts=path.split('/'),name=parts.pop();let dir=root;
 for(const part of parts)dir=await dir.getDirectoryHandle(part,{create});
 return dir.getFileHandle(name,{create});
}
async function applyVersion(app,record){
 // Request permission from the explicit apply click, before asynchronous copying.
 if(!confirm('¿Aplicar '+record.version+' a '+app.name+'? Detén el complemento o cierra Fusion primero. Se guardará una copia previa. No se eliminarán archivos adicionales.'))return;
 const files=updateFiles(record,app);
 if(!await permission(app.handle,'readwrite',true))throw Error('Permiso de escritura no autorizado.');
 // Validate manifest before writing, if supplied.
 const mf=files.find(f=>f.path===app.name+'.manifest');
 if(mf){let m;try{m=JSON.parse(await mf.blob.text());}catch{throw Error('Manifiesto no válido.');}if(String(m.type).toLowerCase()!=='addin')throw Error('El manifiesto no identifica un complemento.');}
 const copy=await snapshot(app);
 await write([copy]);await refresh();
 // Preflight paths before any writes; collisions with directories abort.
 const before=new Map(copy.files.map(f=>[norm(f.path),f]));
 for(const f of files){const old=before.get(norm(f.path));if(old&&old.path!==f.path)throw Error('Diferencia de mayúsculas en '+f.path+'. No se modificó ningún archivo.');const path=norm(f.path);if([...before.keys()].some(p=>p.startsWith(path+'/')||path.startsWith(p+'/')))throw Error('Conflicto de archivo/carpeta en '+f.path);}
 const touched=[];
 try{
  for(const f of files){
   const old=before.get(norm(f.path));
   let handle;
   if(old){handle=await fileAt(app.handle,f.path,false);const actual=await handle.getFile();if(!await sameBytes(actual,old.blob))throw Error('El archivo cambió después de la copia: '+f.path);}
   else{try{await fileAt(app.handle,f.path,false);throw Error('El archivo apareció después de la copia: '+f.path);}catch(e){if(e.name!=='NotFoundError')throw e;}handle=await fileAt(app.handle,f.path,true);}
   touched.push({path:f.path,old,handle});
   await writeBlob(handle,f.blob);
   if(!await sameBytes(await handle.getFile(),f.blob))throw Error('No se pudo verificar '+f.path);
  }
 }catch(e){
  let failures=0;
  for(const f of touched.reverse()){
   try{if(f.old)await writeBlob(f.handle,f.old.blob);else{const parts=f.path.split('/'),name=parts.pop();let dir=app.handle;for(const p of parts)dir=await dir.getDirectoryHandle(p);await dir.removeEntry(name);}}catch{failures++;}
  }
  throw Error('Actualización interrumpida: '+e.message+'. '+(failures?'No se pudo revertir todo; recupera la copia '+copy.version:'Archivos modificados revertidos.')+' Copia previa conservada.');
 }
 try{await scan(false);linkStatus('Versión aplicada y archivos verificados: '+files.length+'. Copia previa guardada. Reinicia el complemento en Fusion.');}catch(e){linkStatus('Archivos aplicados y verificados; no se pudo actualizar la lectura: '+e.message);}
}
async function sameBytes(a,b){if(a.size!==b.size)return false;const [x,y]=await Promise.all([a.arrayBuffer(),b.arrayBuffer()]);const u=new Uint8Array(x),v=new Uint8Array(y);for(let i=0;i<u.length;i++)if(u[i]!==v[i])return false;return true;}
async function writeBlob(handle,blob){const out=await handle.createWritable();try{await out.write(blob);await out.close();}catch(e){try{await out.abort();}catch{}throw e;}}
function renderInstalled(){
 const host=$('installed');if(!host)return;host.replaceChildren();
 for(const app of installedApps){
  const card=el('article',undefined,'family'),line=el('div',undefined,'row spread'),title=el('div');title.append(el('h3',app.name),el('p','Instalada: '+app.version+' · Manifiesto: '+(app.manifestVersion||'sin versión'),'muted'));line.append(title,el('span','Instalado','tag active'));card.append(line);
  const a=el('div',undefined,'row'),save=el('button','Guardar copia instalada','green');save.onclick=()=>linkTask(()=>archiveInstalled(app));a.append(save);
  const options=rows.filter(r=>norm(r.name)===norm(app.name)).filter(r=>{try{updateFiles(r,app);return true;}catch{return false;}});
  if(options.length){const select=el('select');select.setAttribute('aria-label','Versión de '+app.name);for(const r of options.sort((x,y)=>y.date.localeCompare(x.date))){const o=el('option',r.version+(r.active?' (preferida)':''));o.value=r.id;select.append(o);}const apply=el('button','Aplicar / restaurar versión','primary');apply.onclick=()=>{const r=options.find(x=>x.id===select.value);if(r)linkTask(()=>applyVersion(app,r));};a.append(select,apply);}
  else a.append(el('span','Guarda o importa una versión con los nombres originales de sus archivos para poder aplicarla.','muted'));
  card.append(a);host.append(card);
 }
}
$('linkRoot').onclick=()=>linkTask(linkRoot);
$('scanRoot').onclick=()=>linkTask(()=>scan(true));
$('unlinkRoot').onclick=()=>linkTask(async()=>{if(!confirm('¿Desvincular la carpeta? Las copias guardadas no se borrarán.'))return;await setting('delete');linkedRoot=null;installedApps=[];renderInstalled();linkStatus('Carpeta desvinculada. Puedes revocar los permisos de archivos del sitio en Chrome.');});
$('copyPath').onclick=async()=>{try{await navigator.clipboard.writeText($('fusionPath').textContent);linkStatus('Ruta copiada. Pégala en la barra de dirección del selector de carpetas.');}catch{linkStatus('Selecciona y copia manualmente la ruta mostrada.');}};

lock(true);openDB().then(x=>{db=x;return refresh();}).then(()=>{lock(false);status('Biblioteca local disponible.');initLink().catch(e=>linkStatus(e.message));}).catch(e=>{status('No se pudo abrir la biblioteca: '+e.message);});
})();
