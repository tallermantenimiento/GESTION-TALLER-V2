/* LDH: registro monotono de bajas de conceptos variables. R1. */
(function(root){
  'use strict';
  const KEY='LDH_VARIABLE_CONCEPT_DELETIONS_V1';
  const EVENT='ldh:concept-deletions-changed';
  const STANDARD_KEY='LDH_STANDARD_CONCEPT_DELETIONS_V1';
  const SDK='https://www.gstatic.com/firebasejs/12.7.0/';
  const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,160}$/.test(id)&&!['__proto__','constructor','prototype'].includes(id);
  function union(...maps){
    const out=Object.create(null);
    for(const map of maps)if(map&&typeof map==='object'&&!Array.isArray(map)){
      for(const [id,value] of Object.entries(map))if(validId(id)&&Number.isFinite(Number(value))&&Number(value)>0)out[id]=Math.max(out[id]||0,Number(value));
    }
    return out;
  }
  function read(storage,key=KEY){try{return JSON.parse(storage.getItem(key)||'{}')}catch(_){return {}}}
  function standardUnion(...maps){const out=Object.create(null);for(const map of maps)for(const [name,value] of Object.entries(map||{})){const k=norm(name),ts=Number(value);if(k&&Number.isFinite(ts)&&ts>0)out[k]=Math.max(out[k]||0,ts);}return out;}
  let ids=union(read(localStorage),read(sessionStorage)), standard=standardUnion(read(localStorage,STANDARD_KEY),read(sessionStorage,STANDARD_KEY)), verified=false, unsubscribe=null, unsubStandard=null;
  function refreshCache(){ids=union(ids,read(localStorage),read(sessionStorage));return ids;}
  function apply(remote){
    const before=JSON.stringify(ids);ids=union(refreshCache(),remote);
    let persisted=false;for(const st of [localStorage,sessionStorage])try{st.setItem(KEY,JSON.stringify(ids));persisted=true;}catch(_){}
    if(before!==JSON.stringify(ids))root.dispatchEvent(new CustomEvent(EVENT));
    return persisted;
  }
  function filter(rows){const deleted=refreshCache();return (Array.isArray(rows)?rows:[]).filter(v=>v&&!Object.hasOwn(deleted,String(v.id||'')));}
  function standardFilter(rows){
    let tomb=standardUnion(standard,read(localStorage,STANDARD_KEY),read(sessionStorage,STANDARD_KEY));
    for(const st of [localStorage,sessionStorage])for(const k of ['ldh_db','TallerFlowDB'])try{
      const data=JSON.parse(st.getItem(k)||'{}');
      for(const [name,ts] of Object.entries(data?.conceptTombstones||{}))tomb[norm(name)]=Math.max(tomb[norm(name)]||0,Number(ts)||0);
    }catch(_){}
    for(const [name,ts] of Object.entries(standard))tomb[norm(name)]=Math.max(tomb[norm(name)]||0,Number(ts)||0);
    return (Array.isArray(rows)?rows:[]).filter(c=>{
      const raw=c?._ldhUpdatedAtMs??c?.updatedAtMs??c?.updatedAt??0;
      const stamp=Number(raw)||Date.parse(String(raw))||0;
      return c&&(!(tomb[norm(c.name)]>0)||stamp>tomb[norm(c.name)]);
    });
  }
  function references(value,concept){
    if(!value||typeof value!=='object')return false;
    const id=String(concept.id||''), names=new Set([concept.name,...(Array.isArray(concept.parts)?concept.parts:[]).map(p=>p?.recipe?.name)].map(norm).filter(Boolean));
    const visit=(v)=>{
      if(!v||typeof v!=='object')return false;
      for(const [k,x] of Object.entries(v)){
        if(typeof x==='string'){
          if(id&&['variableConceptId','conceptId','id'].includes(k)&&x===id)return true;
          if(['concept','conceptName','calculationConcept','variableConceptName'].includes(k)&&names.has(norm(x)))return true;
        }else if(x&&typeof x==='object'&&visit(x))return true;
      }
      return false;
    };
    return visit(value);
  }
  async function connect(){
    const [apps,auth,fs]=await Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js')]);
    const app=root.__FIREBASE__?.app||apps.getApps().find(a=>a.options.projectId==='gestion-taller-v2');
    if(!app)throw Error('Sesion LDH no disponible');
    const au=root.__FIREBASE__?.auth||auth.getAuth(app),db=root.__FIREBASE__?.db||fs.getFirestore(app);
    return {au,db,auth,fs,ref:fs.doc(db,'backups','variable_concept_deletions_v1'),standardRef:fs.doc(db,'backups','catalogo_conceptos_v1')};
  }
  async function verify(){
    const c=await connect();
    if(!c.au.currentUser)throw Error('Inicia sesion en LDH');
    const snap=await c.fs.getDocFromServer(c.ref);
    apply(snap.exists()?snap.data().ids:{});
    verified=true;return c;
  }
  async function assertUnused(concept,c){
    c=c||await connect();if(!c.au.currentUser)throw Error('Inicia sesion en LDH');
    const [orders,deleted]=await Promise.all([c.fs.getDocsFromServer(c.fs.collection(c.db,'taller_data','work_orders','orders')),c.fs.getDocsFromServer(c.fs.collection(c.db,'taller_data','work_orders','deleted'))]);
    if([...orders.docs,...deleted.docs].some(d=>references(d.data(),concept)))throw Error('Concepto utilizado por una OT. No se puede eliminar.');
    return c;
  }
  async function deleteVariable(concept){
    if(!validId(concept?.id))throw Error('Identificador no valido');
    const c=await verify();await assertUnused(concept,c);
    await c.fs.runTransaction(c.db,async tx=>{
      const snap=await tx.get(c.ref), merged=union(snap.exists()?snap.data().ids:{},{[concept.id]:Date.now()});
      tx.set(c.ref,{schema:1,ids:{...merged},updatedAt:c.fs.serverTimestamp()});
    });
    const check=await c.fs.getDocFromServer(c.ref);
    if(!check.exists()||!Object.hasOwn(check.data().ids||{},concept.id))throw Error('Borrado no confirmado en nube');
    apply(check.data().ids);return true;
  }
  let started=false, starting=false;
  async function start(){
    if(started||starting)return;
    starting=true;
    try{
      const c=await connect();started=true;
      c.auth.onAuthStateChanged(c.au,user=>{
        verified=false;if(unsubscribe)unsubscribe();if(unsubStandard)unsubStandard();
        if(!user)return;
        unsubscribe=c.fs.onSnapshot(c.ref,{includeMetadataChanges:true},snap=>{
          if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
          verified=true;apply(snap.exists()?snap.data().ids:{});
        },err=>{verified=false;console.warn('[LDH bajas]',err);});
        unsubStandard=c.fs.onSnapshot(c.standardRef,{includeMetadataChanges:true},snap=>{
          if(snap.metadata.fromCache||snap.metadata.hasPendingWrites||!snap.exists())return;
          standard=standardUnion(standard,snap.data().conceptTombstones);
          for(const st of [localStorage,sessionStorage])try{st.setItem(STANDARD_KEY,JSON.stringify(standard));}catch(_){}
          root.dispatchEvent(new CustomEvent(EVENT));
        },err=>console.warn('[LDH bajas estándar]',err));
      });
    }catch(e){started=false;}finally{starting=false;}
  }
  root.addEventListener('storage',e=>{if(e.key===KEY||e.key===STANDARD_KEY){refreshCache();root.dispatchEvent(new CustomEvent(EVENT));}});
  root.LDHConceptDeletionsV1={filter,standardFilter,references,union,verify,assertUnused,deleteVariable,isVerified:()=>verified,isDeleted:id=>Object.hasOwn(refreshCache(),String(id)),start,EVENT};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
  root.addEventListener('load',start,{once:true});
  root.addEventListener('focus',start);
  let retries=0;const timer=setInterval(()=>{if(started||++retries>30){clearInterval(timer);return;}start();},500);
})(window);
