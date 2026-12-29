import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createFabricacionAdapter,testing,MARK,PARTS} from '../ldh-fabricacion-store-core.mjs';
function mock(original){
 const records=new Map([['taller_data/fabricacion',structuredClone(original)]]);
 const db={};const ref=path=>({path,firestore:db});
 const root=ref('taller_data/fabricacion');let reads=0,writes=0,fail=false,retryMutation=null;
 const observers=new Map();
 const makeSnap=r=>{const data=records.get(r.path);return {ref:r,id:r.path.split('/').at(-1),exists:()=>data!==undefined,data:()=>structuredClone(data),metadata:{fromCache:false}};};
 const sdk={
  doc:(r,id)=>ref(r.path+'/'+id),collection:(r,id)=>ref(r.path+'/'+id),
  getDoc:async r=>makeSnap(r),getDocFromServer:async r=>makeSnap(r),
  onSnapshot(r,options,next,error){observers.set(r.path,next);queueMicrotask(()=>next(makeSnap(r)));return ()=>observers.delete(r.path);},
  async runTransaction(db,fn){const ops=[];const tx={
    async get(r){assert.equal(ops.length,0,'all reads before writes');reads++;return makeSnap(r);},
    set(r,v){ops.push(['set',r.path,structuredClone(v)]);},
    update(r,v){ops.push(['update',r.path,structuredClone(v)]);},
    delete(r){ops.push(['delete',r.path]);}
   };const result=await fn(tx);if(retryMutation){const mutate=retryMutation;retryMutation=null;mutate(records);return sdk.runTransaction(db,fn);}if(fail)throw Error('offline / permission failure');
   for(const [op,p,v] of ops){writes++;if(op==='delete')records.delete(p);else if(op==='set')records.set(p,v);else records.set(p,{...records.get(p),...v});}
   for(const p of new Set(ops.map(o=>o[1])))observers.get(p)?.(makeSnap(ref(p)));
   return result;
  },
 };
 return {adapter:createFabricacionAdapter(sdk),root,records,db,counts:()=>({reads,writes}),setFail:v=>fail=v,retryWith:fn=>retryMutation=fn,ref};
}
const basic={ldh_db:JSON.stringify({deliveries:[{id:'one',materials:[{note:'á😀'}],history:[]}],concepts:[]}),inbox:'[]',overrides:'{}',prepMeta:{A:'{"a":1}'},prepRecepcion:{},phaseFlowV19:{A:{flow:{fab:3,pintura:0,almacen:0,entregado:0}},B:{flow:{fab:0,pintura:1,almacen:0,entregado:0}}},cabinDeleteRequestsV1:{},source:'test',unknown:{foo:3}};
const input=process.argv[2]?JSON.parse(readFileSync(process.argv[2],'utf8')).datos:basic;
async function roundtrip(input){
 const m=mock(input),a=m.adapter,root=m.root;
 assert.deepEqual((await a.getDoc(root)).data(),input);
 await assert.rejects(a.activate(root,{confirmCutover:true,expectedLegacy:{...input,source:'wrong'}}),/cambió/);
 assert.equal(m.counts().writes,0);
 m.setFail(true);await assert.rejects(a.activate(root,{confirmCutover:true,expectedLegacy:input}),/offline/);m.setFail(false);
 assert.deepEqual(m.records.get(root.path),input);
 await a.activate(root,{confirmCutover:true,expectedLegacy:input});
 assert(m.records.get(root.path)[MARK]);
 assert.deepEqual((await a.getDoc(root)).data(),input);
 assert.deepEqual((await a.getDocFromServer(root)).data(),input);
 const key=Object.keys(input.phaseFlowV19)[0],before=m.counts();
 let expected=structuredClone(input);
 expected.phaseFlowV19[key].testR200={value:7};
 expected.source='fabricacion_test';
 await a.runTransaction(m.db,async tx=>{let s=await tx.get(root);assert(s.data().phaseFlowV19[key]);tx.update(root,{['phaseFlowV19.'+key+'.testR200']:{value:7},source:'fabricacion_test'});},{ldhPhaseKeys:[key]});
 const delta={reads:m.counts().reads-before.reads,writes:m.counts().writes-before.writes};
 assert.equal(delta.reads,2);assert.equal(delta.writes,2);
 assert.deepEqual((await a.getDoc(root)).data(),expected);
 // Observer reconstruction: first full, then contiguous delta.
 let seen=[];const off=a.onSnapshot(root,s=>seen.push(s.data()),e=>{throw e});
 await new Promise(r=>setTimeout(r,5));assert.deepEqual(seen.at(-1),expected);
 const prior=m.counts();expected.phaseFlowV19[key].testR200={value:8};
 await a.runTransaction(m.db,async tx=>{await tx.get(root);tx.update(root,{['phaseFlowV19.'+key+'.testR200']:{value:8}});},{ldhPhaseKeys:[key]});
 await new Promise(r=>setTimeout(r,5));assert.deepEqual(seen.at(-1),expected);assert.equal(m.counts().reads-prior.reads,4);
 off();
 // Retry after a concurrent modification of a different phase.
 const other=Object.keys(input.phaseFlowV19).find(k=>k!==key);
 if(other){
  const otherId=root.path+'/'+PARTS+'/'+testing.partId('phaseFlowV19',other);
  m.retryWith(records=>{
   const d=records.get(otherId);d.value.concurrent='preserved';
   const r=records.get(root.path);r[MARK].revision++;r[MARK].delta=[testing.partId('phaseFlowV19',other)];
  });
  expected.phaseFlowV19[other].concurrent='preserved';expected.phaseFlowV19[key].retry='yes';
  await a.runTransaction(m.db,async tx=>{await tx.get(root);tx.update(root,{['phaseFlowV19.'+key+'.retry']:'yes'});},{ldhPhaseKeys:[key]});
  assert.deepEqual((await a.getDoc(root)).data(),expected);
 }
 // Unrelated data is not changed, failed writes are atomic.
 await a.runTransaction(m.db,async tx=>{const s=await tx.get(m.ref('other/doc'));assert(!s.exists());tx.set(m.ref('other/doc'),{keep:1});});
 assert.deepEqual(m.records.get('other/doc'),{keep:1});
 m.setFail(true);await assert.rejects(a.updateDoc(root,{source:'failure'}));m.setFail(false);
 assert.deepEqual((await a.getDoc(root)).data(),expected);
 await assert.rejects(a.deleteDoc(root),/bloqueado/);
 // Restore/set full retains exact unknown data and independently changes indexed OTs.
 const next={...expected,phaseFlowV19:{...expected.phaseFlowV19,NEW:{flow:{fab:0,pintura:16,almacen:0,entregado:0}}},inbox:'[{"new":true}]'};
 await a.setDoc(root,next);assert.deepEqual((await a.getDoc(root)).data(),next);
 const removed=structuredClone(next);delete removed.phaseFlowV19.NEW;
 await a.setDoc(root,removed);assert.deepEqual((await a.getDoc(root)).data(),removed);
 assert(!m.records.has(root.path+'/'+PARTS+'/'+testing.partId('phaseFlowV19','NEW')));
 console.log('Round trip, scoped writes, listeners, rollback-on-error, restore: OK; physical docs',m.records.size-1);
}
await roundtrip(input);
const big={...basic,ldh_db:'😀á'.repeat(650000),inbox:'x'.repeat(1500000),phaseFlowV19:Object.fromEntries(Array.from({length:220},(_,i)=>['OT-'+i,{flow:{fab:i,pintura:0},note:'x'.repeat(300)}]))};
await roundtrip(big);
const packed=testing.pack(big);assert([...packed.parts.values()].every(p=>Buffer.byteLength(JSON.stringify(p))<700000));
console.log('PASS >5 MB logical data; no documents >700 KB');
