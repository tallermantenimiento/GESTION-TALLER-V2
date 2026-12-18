/* LDH — archivo recuperable, limitado a dos claves de las hojas antiguas. */
(function(root){
 'use strict';
 const KEYS=['cutsheets:v1','cutTemplate:concepto:sheet1'];
 const DATABASE='LDH_LEGACY_CUT_ARCHIVE_V1',STORE='versions';
 const isKey=k=>KEYS.includes(k);
 const open=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open(DATABASE,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'id'});};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Archivo bloqueado'));
 });
 async function withStore(mode,fn){
  const db=await open();
  try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,mode),store=tx.objectStore(STORE);let result;
   tx.oncomplete=()=>resolve(result);tx.onerror=tx.onabort=()=>reject(tx.error||Error('Archivo local no confirmado'));
   try{fn(store,x=>result=x);}catch(e){try{tx.abort();}catch(_){}reject(e);}
  });}finally{db.close();}
 }
 const readAll=()=>withStore('readonly',(s,done)=>{const r=s.getAll();r.onsuccess=()=>done(r.result||[]);});
 // Fail closed: only skip an incoming value when an exact archived copy is readable.
 async function filterRestore(all){
  if(!all||!KEYS.some(k=>Object.hasOwn(all,k)))return all;
  let records;try{records=await readAll();}catch(_){return all;}
  const result={...all};
  for(const key of KEYS)if(Object.hasOwn(result,key)&&localStorage.getItem(key)===null&&records.some(r=>r.key===key&&r.verified===true&&r.value===result[key]))delete result[key];
  return result;
 }
 const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('');
 const chunks=value=>{const out=[];for(let i=0;i<value.length;){let end=Math.min(i+100000,value.length);if(end<value.length&&/[\uD800-\uDBFF]/.test(value[end-1]))end--;out.push(value.slice(i,end));i=end;}return out.length?out:[''];};
 async function archiveCloud(sdk,db,key,value){
  const hash=await digest(value),id='ldh_legacy_cuts_v1_'+KEYS.indexOf(key)+'_'+hash, parts=chunks(value);
  const ref=sdk.doc(db,'backups',id);
  const verify=async()=>{
   const head=await sdk.getDocFromServer(ref);
   if(!head.exists()||head.data().key!==key||head.data().sha256!==hash||head.data().characters!==value.length||head.data().totalChunks!==parts.length)throw Error('Metadatos de archivo no confirmados');
   for(let i=0;i<parts.length;i++){
    const snap=await sdk.getDocFromServer(sdk.doc(db,'backups',id,'chunks',String(i)));
    if(!snap.exists()||snap.data().part!==parts[i])throw Error('Fragmento de archivo no confirmado');
   }
  };
  const existing=await sdk.getDocFromServer(ref);
  if(existing.exists()){await verify();return {id,key,value,sha256:hash,verified:true};}
  // Content-addressed immutable documents; never overwrite a different value.
  for(let i=0;i<parts.length;i++){
   const r=sdk.doc(db,'backups',id,'chunks',String(i)),old=await sdk.getDocFromServer(r);
   if(old.exists()){if(old.data().part!==parts[i])throw Error('Colisión de fragmento');}
   else await sdk.setDoc(r,{i,part:parts[i]});
   const checked=await sdk.getDocFromServer(r);if(!checked.exists()||checked.data().part!==parts[i])throw Error('No se pudo verificar el fragmento guardado');
  }
  await sdk.setDoc(ref,{schema:1,key,sha256:hash,characters:value.length,totalChunks:parts.length,archivedAt:sdk.serverTimestamp()});
  await verify();
  return {id,key,value,sha256:hash,verified:true};
 }
 // A stale final fragment can follow an otherwise complete JSON object.
 // Only recover a strictly valid first object. Preserve the entire original
 // byte-for-byte in IndexedDB before removing any local cut data.
 function parseBackup(raw){
  try{return {data:JSON.parse(raw),rawFallback:null};}catch(original){
   let i=0;while(i<raw.length&&/\s/.test(raw[i]))i++;
   if(raw[i]!=='{')throw Error('Respaldo general dañado: no hay un objeto JSON inicial');
   const stack=[];let quoted=false,escaped=false,end=-1;
   for(;i<raw.length;i++){
    const ch=raw[i];
    if(quoted){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quoted=false;continue;}
    if(ch==='"'){quoted=true;continue;}
    if(ch==='{'||ch==='[')stack.push(ch);
    else if(ch==='}'||ch===']'){
     if(stack.pop()!==(ch==='}'?'{':'['))throw Error('Respaldo general dañado antes de finalizar el JSON');
     if(!stack.length){end=i+1;break;}
    }
   }
   if(end<0||!raw.slice(end).trim())throw Error('Respaldo general incompleto o inválido; no se retira nada');
   let data;
   try{data=JSON.parse(raw.slice(0,end));const ldh=JSON.parse(data.ldh_db);if(!Array.isArray(ldh?.concepts)||!ldh.concepts.length)throw Error('Sin conceptos');}
   catch(e){throw Error('No se pudo verificar el objeto completo del respaldo general; no se retira nada');}
   return {data,rawFallback:raw};
  }
 }
 async function readCloud(sdk,db){
  const ref=sdk.doc(db,'backups','backup_main'),head=await sdk.getDocFromServer(ref);
  if(!head.exists())throw Error('No existe backup_main; no se retira nada');
  const meta=head.data(),count=Number(meta.totalChunks);
  if(!Number.isSafeInteger(count)||count<1||count>100)throw Error('Respaldo general no verificable');
  let raw='';
  for(let i=0;i<count;i++){
   const snap=await sdk.getDocFromServer(sdk.doc(db,'backups','backup_main','chunks',String(i)));
   if(!snap.exists()||typeof snap.data().part!=='string')throw Error('Respaldo general incompleto');
   raw+=snap.data().part;
  }
  const after=await sdk.getDocFromServer(ref);
  // Compare metadata including server timestamp to detect concurrent backup writes.
  if(!after.exists()||JSON.stringify(meta)!==JSON.stringify(after.data()))throw Error('El respaldo general cambió mientras se leía; inténtalo de nuevo');
  const {data,rawFallback}=parseBackup(raw);
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Respaldo general inválido');
  return {data,rawFallback,meta:JSON.stringify(meta)};
 }
 let pending=false;
 async function archive(sdk,db){
  if(pending)throw Error('Archivado ya en marcha');
  pending=true;
  try{
   const originals=KEYS.map(key=>({key,value:localStorage.getItem(key)})).filter(x=>x.value!==null);
   if(!originals.length)return {removed:0,characters:0,records:[]};
   const snapshot=await readCloud(sdk,db);
   const versions=[...originals];
   for(const key of KEYS){
    if(Object.hasOwn(snapshot.data,key)){
     const value=snapshot.data[key];if(typeof value!=='string')throw Error('Valor de respaldo no verificable: '+key);
     if(!versions.some(x=>x.key===key&&x.value===value))versions.push({key,value});
    }
   }
   const records=[];
   for(const x of versions)records.push(await archiveCloud(sdk,db,x.key,x.value));
   // Preserve the entire inconsistent general backup locally, including the
   // suffix, not just the successfully parsed prefix. Never rewrite backup_main.
   const rawRecord=snapshot.rawFallback===null?null:{id:'raw_backup_main_'+await digest(snapshot.rawFallback),key:'backup_main:raw-snapshot',value:snapshot.rawFallback,verified:true,source:'backup_main_inconsistent'};
   const localRecords=rawRecord?[...records,rawRecord]:records;
   await withStore('readwrite',(s)=>localRecords.forEach(x=>s.put(x)));
   const stored=await readAll();
   if(localRecords.some(x=>!stored.some(y=>y.id===x.id&&y.key===x.key&&y.value===x.value&&y.verified===true)))throw Error('Copia local independiente no confirmada');
   // No remove if another device or tab changed either source during backup.
   const last=await readCloud(sdk,db);
   if(snapshot.rawFallback!==last.rawFallback)throw Error('Los fragmentos del respaldo general cambiaron durante el archivado; no se retira nada');
   for(const key of KEYS)if(last.data[key]!==snapshot.data[key])throw Error('Las hojas en nube cambiaron durante el archivado; no se retira nada');
   if(originals.some(x=>localStorage.getItem(x.key)!==x.value))throw Error('Los datos locales cambiaron; no se retira nada');
   let removed=0,characters=0;
   for(const x of originals){
    if(localStorage.getItem(x.key)!==x.value)continue;
    localStorage.removeItem(x.key);
    if(localStorage.getItem(x.key)===null){removed++;characters+=x.key.length+x.value.length;}
   }
   return {removed,characters,records,rawBackupPreserved:!!rawRecord};
  }finally{pending=false;}
 }
 async function download(){
  const records=await readAll();
  if(!records.length)throw Error('No hay cortes antiguos archivados en este navegador');
  const url=URL.createObjectURL(new Blob([JSON.stringify({schema:DATABASE,records},null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='LDH_CORTES_ANTIGUOS_RESPALDO.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  return records.length;
 }
 root.LDHLegacyCutArchiveV1={keys:KEYS.slice(),filterRestore,archive,download};
})(window);
