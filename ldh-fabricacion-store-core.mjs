// LDH R200 candidate. Only the exact Fabricacion reference is virtualized.
// No automatic migration: legacy stays readable until an explicit, atomic cutover.
export const MARK='__ldhFabricacionV200';
export const PARTS='partsV200';
const MAPS=['phaseFlowV19','prepMeta','prepRecepcion','cabinDeleteRequestsV1'];
const STRINGS=['ldh_db','inbox','overrides'];
const MAX_CHARS=48000, MAX_DOC_BYTES=700000, PAGE=180, MAX_WRITES=450;
const utf8=s=>new TextEncoder().encode(s).length;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const plain=v=>v!==null&&typeof v==='object'&&(Object.getPrototypeOf(v)===Object.prototype||Object.getPrototypeOf(v)===null);
function clone(v){if(Array.isArray(v))return v.map(clone);if(!plain(v))return v;return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clone(x)]));}
function deepEq(a,b){if(Object.is(a,b))return true;if(a&&typeof a.isEqual==='function')return a.isEqual(b);if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((x,i)=>deepEq(x,b[i]));if(plain(a)&&plain(b))return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>own(b,k)&&deepEq(a[k],b[k]));return false;}
function safeId(s){const id=encodeURIComponent(s);if(utf8(id)>1300)throw Error('R200: clave de registro demasiado larga');return id;}
const partId=(f,k)=>'m_'+MAPS.indexOf(f)+'_'+safeId(k);
const stringId=(f,n)=>'s_'+STRINGS.indexOf(f)+'_'+n;
const indexId=n=>'i_'+n;
function split(s){const out=[];for(let i=0;i<s.length;){let end=Math.min(s.length,i+MAX_CHARS);if(end<s.length&&/[\uD800-\uDBFF]/.test(s[end-1]))end--;out.push(s.slice(i,end));i=end;}return out.length?out:[''];}
function checkSize(v){let size=utf8(JSON.stringify(v));if(size>MAX_DOC_BYTES)throw Error('R200: registro individual supera margen seguro; operación cancelada sin cambios');}
function pack(logical){
 const metadata={},parts=new Map(),catalog=[],mapFields=[];
 for(const [f,v] of Object.entries(logical)){
  if(f===MARK)throw Error('R200: marcador reservado');
  if(STRINGS.includes(f)&&typeof v==='string'){
   split(v).forEach((value,n)=>{const id=stringId(f,n);parts.set(id,{value});catalog.push({id,f,n});});continue;
  }
  if(MAPS.includes(f)&&plain(v)){
   mapFields.push(f);for(const [k,value] of Object.entries(v).sort(([a],[b])=>a<b?-1:a>b?1:0)){const id=partId(f,k);parts.set(id,{value});catalog.push({id,f,k});}continue;
  }
  metadata[f]=v;
 }
 catalog.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 let pageCount=0;for(let i=0;i<catalog.length;i+=PAGE)parts.set(indexId(pageCount++),{entries:catalog.slice(i,i+PAGE)});
 for(const p of parts.values())checkSize(p);checkSize(metadata);
 return {metadata,parts,pageCount,mapFields};
}
function unpack(root,cat,parts){
 const logical=clone(root);const m=logical[MARK];delete logical[MARK];
 for(const f of m.mapFields||[])logical[f]={};
 const strings=new Map(),ids=new Set();
 for(const entry of cat){
  const {id,f,k,n}=entry;
  if(ids.has(id)||!parts.has(id))throw Error('R200: índice incompleto o duplicado');ids.add(id);
  const piece=parts.get(id);if(!own(piece,'value'))throw Error('R200: pieza sin valor');
  if(STRINGS.includes(f)&&Number.isInteger(n)&&n>=0&&id===stringId(f,n)){
   if(typeof piece.value!=='string')throw Error('R200: texto inválido');
   const a=strings.get(f)||[];a[n]=piece.value;strings.set(f,a);
  }else if(MAPS.includes(f)&&typeof k==='string'&&id===partId(f,k)&&plain(logical[f])){
   Object.defineProperty(logical[f],k,{value:clone(piece.value),enumerable:true,writable:true,configurable:true});
  }else throw Error('R200: entrada de índice inválida');
 }
 for(const [f,a] of strings){if(Array.from(a).some(x=>typeof x!=='string'))throw Error('R200: fragmento de texto ausente');logical[f]=a.join('');}
 return logical;
}
function patchObject(target,path,value){
 const keys=path.split('.');let cur=target;
 for(const k of keys.slice(0,-1)){if(!own(cur,k)||!plain(cur[k]))Object.defineProperty(cur,k,{value:{},writable:true,enumerable:true,configurable:true});cur=cur[k];}
 Object.defineProperty(cur,keys.at(-1),{value:clone(value),writable:true,enumerable:true,configurable:true});
}
function mergeDeep(a,b){const out=clone(a);for(const [k,v] of Object.entries(b))Object.defineProperty(out,k,{value:plain(v)&&plain(out[k])?mergeDeep(out[k],v):clone(v),enumerable:true,writable:true,configurable:true});return out;}
const isRoot=r=>r?.path==='taller_data/fabricacion'&&(!r.firestore?.app?.options?.projectId||r.firestore.app.options.projectId==='gestion-taller-v2');
const markerOf=d=>d?.[MARK];
function validMarker(m){if(!m||m.schema!==1||!Number.isSafeInteger(m.revision)||m.revision<1||!Number.isSafeInteger(m.pageCount)||m.pageCount<0||m.pageCount>100000||!Array.isArray(m.mapFields)||m.mapFields.some(f=>!MAPS.includes(f)))throw Error('R200: formato de almacenamiento no reconocido');}
function virtualSnap(snap,logical,exists=true){return new Proxy(snap,{get(t,k){if(k==='data')return ()=>exists?clone(logical):undefined;if(k==='exists')return ()=>exists;if(k==='get')return field=>String(field).split('.').reduce((v,p)=>v?.[p],logical);const v=Reflect.get(t,k,t);return typeof v==='function'?v.bind(t):v;}});}
export function createFabricacionAdapter(sdk){
 const refPart=(ref,id)=>sdk.doc(sdk.collection(ref,PARTS),id);
 const getPart=async(tx,ref,id)=>{const s=await tx.get(refPart(ref,id));if(!s.exists())throw Error('R200: falta pieza '+id);return s.data();};
 async function full(tx,ref,snap,cache){
  const root=snap.data()||{},m=markerOf(root);validMarker(m);
  if(cache&&markerOf(cache.root)?.revision+1===m.revision&&Array.isArray(m.delta)){
   const parts=new Map(cache.parts);
   const changed=await Promise.all(m.delta.map(async id=>[id,await tx.get(refPart(ref,id))]));
   for(const [id,p] of changed){if(p.exists())parts.set(id,p.data());else parts.delete(id);}
   const pages=Array.from({length:m.pageCount},(_,i)=>parts.get(indexId(i)));
   if(pages.some(p=>!Array.isArray(p?.entries)))throw Error('R200: actualización de índice incompleta');
   const cat=pages.flatMap(p=>p.entries);
   const expected=new Set([...cat.map(e=>e.id),...pages.map((_,i)=>indexId(i))]);
   for(const id of parts.keys())if(!expected.has(id))parts.delete(id);
   return {snap,root,logical:unpack(root,cat,parts),parts,mode:'full'};
  }
  const pages=await Promise.all(Array.from({length:m.pageCount},(_,i)=>getPart(tx,ref,indexId(i))));
  const cat=pages.flatMap(p=>{if(!Array.isArray(p.entries))throw Error('R200: índice inválido');return p.entries;});
  const entries=await Promise.all(cat.map(async e=>[e.id,await getPart(tx,ref,e.id)]));
  const parts=new Map(entries);pages.forEach((p,i)=>parts.set(indexId(i),p));
  return {snap,root,logical:unpack(root,cat,parts),parts,mode:'full'};
 }
 async function load(tx,ref,keys){
  const snap=await tx.get(ref);
  const root=snap.exists()?snap.data()||{}:{};
  const m=markerOf(root);
  if(!m)return {snap,root,logical:clone(root),parts:new Map(),mode:'legacy'};
  validMarker(m);
  // A scoped transaction is allowed only for already indexed phase entries.
  // Any missing entry falls back to the full legacy-compatible snapshot.
  if(keys?.length&&m.mapFields.includes('phaseFlowV19')){
   const ids=[...new Set(keys)].map(k=>[k,partId('phaseFlowV19',k)]);
   const entries=await Promise.all(ids.map(async ([k,id])=>[k,id,await tx.get(refPart(ref,id))]));
   if(entries.every(e=>e[2].exists())){
    const logical=clone(root);delete logical[MARK];logical.phaseFlowV19={};
    const parts=new Map();
    for(const [k,id,p] of entries){const d=p.data();if(!own(d,'value'))throw Error('R200: fase sin dato');parts.set(id,d);Object.defineProperty(logical.phaseFlowV19,k,{value:clone(d.value),enumerable:true,writable:true,configurable:true});}
    return {snap,root,logical,parts,mode:'scoped',keys:new Set(ids.map(e=>e[0]))};
   }
  }
  return full(tx,ref,snap);
 }
 function stage(tx,ref,state,logical,{activate=false}={}){
  if(state.mode==='legacy'&&!activate)throw Error('R200: uso interno inválido');
  let meta,parts,marker,removed=[];
  const old=state.root[MARK];
  if(state.mode==='scoped'){
   if(!plain(logical.phaseFlowV19)||Object.keys(logical.phaseFlowV19).some(k=>!state.keys.has(k))||Object.keys(logical.phaseFlowV19).length!==state.keys.size)throw Error('R200: una transacción de fase no puede crear o eliminar órdenes');
   meta=clone(logical);delete meta.phaseFlowV19;
   if(Object.keys(meta).some(k=>MAPS.includes(k)||STRINGS.includes(k)))throw Error('R200: actualización no válida en modo fase');
   parts=new Map([...state.keys].map(k=>[partId('phaseFlowV19',k),{value:logical.phaseFlowV19[k]}]));
   marker={...old};
  }else{
   const p=pack(logical);meta=p.metadata;parts=p.parts;
   removed=[...state.parts.keys()].filter(k=>!parts.has(k));
   marker={schema:1,pageCount:p.pageCount,mapFields:p.mapFields};
  }
  checkSize(meta);for(const v of parts.values())checkSize(v);
  const changes=[...parts].filter(([id,v])=>!state.parts.has(id)||!deepEq(state.parts.get(id),v));
  // Root is the commit fence; all parts and root are atomically updated.
  marker={...marker,revision:(old?.revision||0)+1};
  const delta=[...changes.map(([id])=>id),...removed];marker.delta=delta.length<=80?delta:null;
  if(changes.length+removed.length+1>MAX_WRITES)throw Error('R200: operación demasiado grande para una transacción segura; no se ha escrito nada');
  checkSize({...meta,[MARK]:marker});
  for(const [id,v] of changes)tx.set(refPart(ref,id),v);
  for(const id of removed)tx.delete(refPart(ref,id));
  tx.set(ref,{...meta,[MARK]:marker});
 }
 async function runTransaction(db,fn,options){
  const {ldhPhaseKeys,...nativeOptions}=options||{};
  return sdk.runTransaction(db,async raw=>{
   let state=null,rootRef=null,logical=null,dirty=false,deleted=false;
   const ensure=async ref=>{if(!state){rootRef=ref;state=await load(raw,ref,ldhPhaseKeys);logical=clone(state.logical);}return state;};
   const wrapper={
    async get(ref){if(!isRoot(ref))return raw.get(ref);const s=await ensure(ref);return s.mode==='legacy'?s.snap:virtualSnap(s.snap,logical,!deleted);},
    set(ref,data,opts){if(!isRoot(ref)){raw.set(ref,data,opts);return wrapper;}if(!state)throw Error('R200: lee Fabricación antes de escribir en la transacción');if(state.mode==='legacy'){raw.set(ref,data,opts);return wrapper;}if(state.mode==='scoped')throw Error('R200: set completo no permitido en modo fase');if(opts?.mergeFields)throw Error('R200: mergeFields no soportado en Fabricación');logical=opts?.merge?mergeDeep(logical,data):clone(data);dirty=true;deleted=false;return wrapper;},
    update(ref,data,...rest){if(!isRoot(ref)){raw.update(ref,data,...rest);return wrapper;}if(!state)throw Error('R200: lee Fabricación antes de actualizar');if(state.mode==='legacy'){raw.update(ref,data,...rest);return wrapper;}if(rest.length||!plain(data))throw Error('R200: actualización de Fabricación requiere mapa de campos');for(const [path,v] of Object.entries(data)){if(path===MARK||path.startsWith(MARK+'.'))throw Error('R200: marcador reservado');if(state.mode==='scoped'&&(path.startsWith('phaseFlowV19.')?!state.keys.has(path.split('.')[1]):MAPS.includes(path.split('.')[0])||STRINGS.includes(path.split('.')[0])))throw Error('R200: campo fuera de la fase seleccionada');patchObject(logical,path,v);}dirty=true;return wrapper;},
    delete(ref){if(!isRoot(ref)){raw.delete(ref);return wrapper;}if(!state)throw Error('R200: lee Fabricación antes de borrar');if(state.mode==='legacy'){raw.delete(ref);return wrapper;}throw Error('R200: borrado global de Fabricación bloqueado; requiere procedimiento de mantenimiento');}
   };
   const result=await fn(wrapper);
   if(dirty)stage(raw,rootRef,state,logical);
   return result;
  },options?nativeOptions:undefined);
 }
 async function readRoot(ref,method,opts){
  const snap=await method(ref,opts);if(!snap.exists()||!markerOf(snap.data()))return snap;
  return sdk.runTransaction(ref.firestore,async tx=>{const state=await load(tx,ref);return state.mode==='legacy'?state.snap:virtualSnap(state.snap,state.logical);});
 }
 async function getPhaseDoc(ref,key){if(!isRoot(ref))throw Error('R200: referencia no válida');return sdk.runTransaction(ref.firestore,async tx=>{const s=await load(tx,ref,[key]);return s.mode==='legacy'?s.snap:virtualSnap(s.snap,s.logical);});}
 const getDoc=(ref,...args)=>isRoot(ref)?readRoot(ref,sdk.getDoc):sdk.getDoc(ref,...args);
 const getDocFromServer=(ref,...args)=>isRoot(ref)?readRoot(ref,sdk.getDocFromServer):sdk.getDocFromServer(ref,...args);
 function onSnapshot(ref,...args){
  if(!isRoot(ref))return sdk.onSnapshot(ref,...args);
  let stop=false,serial=0,cache=null;
  let options=typeof args[0]==='object'&&('includeMetadataChanges' in args[0]||'source' in args[0])?args.shift():{};
  let observer=typeof args[0]==='function'?{next:args[0],error:args[1],complete:args[2]}:args[0];
  const unsub=sdk.onSnapshot(ref,options,snap=>{
   const token=++serial;
   if(!snap.exists()||!markerOf(snap.data())){cache=null;observer?.next?.(snap);return;}
   // Never pass a manifest or partial package as a confirmed snapshot.
   if(snap.metadata?.fromCache)return;
   sdk.runTransaction(ref.firestore,async tx=>{
    const verified=await tx.get(ref);const root=verified.data()||{};
    if(!verified.exists()||!markerOf(root))return {snap:verified,mode:'legacy'};
    if(cache&&markerOf(cache.root)?.revision===markerOf(root).revision)
     return {...cache,snap:verified};
    return full(tx,ref,verified,cache);
   }).then(s=>{if(!stop&&token===serial){cache=s.mode==='full'?s:null;observer?.next?.(cache?virtualSnap(s.snap,s.logical):s.snap);}}).catch(e=>{if(!stop&&token===serial){cache=null;observer?.error?.(e);}});
  },e=>{if(!stop)observer?.error?.(e);});
  return ()=>{stop=true;serial++;unsub();};
 }
 async function setDoc(ref,data,opts){if(!isRoot(ref))return sdk.setDoc(ref,data,opts);return runTransaction(ref.firestore,async tx=>{await tx.get(ref);tx.set(ref,data,opts);});}
 async function updateDoc(ref,data,...rest){if(!isRoot(ref))return sdk.updateDoc(ref,data,...rest);return runTransaction(ref.firestore,async tx=>{await tx.get(ref);tx.update(ref,data,...rest);});}
 async function deleteDoc(ref){if(!isRoot(ref))return sdk.deleteDoc(ref);return runTransaction(ref.firestore,async tx=>{await tx.get(ref);tx.delete(ref);});}
 // The candidate does not call this automatically. A guarded maintenance
 // procedure must first enforce the revision fence in Firestore rules.
 async function activate(ref,{expectedLegacy,confirmCutover=false}={}){
  if(!isRoot(ref)||!confirmCutover||!expectedLegacy)throw Error('R200: activación requiere respaldo exacto y autorización');
  return sdk.runTransaction(ref.firestore,async tx=>{
   const s=await load(tx,ref);if(s.mode!=='legacy')return {already:true};
   if(!s.snap.exists()||!deepEq(s.logical,expectedLegacy))throw Error('R200: el original cambió desde el respaldo; no se ha migrado');
   stage(tx,ref,s,s.logical,{activate:true});return {migrated:true};
  });
 }
 return {getDoc,getDocFromServer,onSnapshot,runTransaction,setDoc,updateDoc,deleteDoc,activate,getPhaseDoc};
}
export const testing={pack,unpack,deepEq,partId,split};
