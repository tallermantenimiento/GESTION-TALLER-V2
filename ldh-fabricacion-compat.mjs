import {createFabricacionAdapter} from './ldh-fabricacion-store-core.mjs';
// Retain the actual compat Firebase app/auth session. Never create a new login.
const normalize=s=>({raw:s,ref:s.ref,id:s.id,metadata:s.metadata,exists:()=>s.exists,data:()=>s.data()});
const sdk={
 doc:(c,id)=>c.doc(id),
 collection:(r,name)=>r.collection(name),
 getDoc:async r=>normalize(await r.get()),
 getDocFromServer:async r=>normalize(await r.get({source:'server'})),
 runTransaction:(db,fn)=>db.runTransaction(tx=>fn({get:async r=>normalize(await tx.get(r))})),
 onSnapshot:(r,o,next,error)=>r.onSnapshot(o,s=>next(normalize(s)),error)
};
const adapter=createFabricacionAdapter(sdk);
export function observeFabricacionCompat(ref,options,next,error){
 return adapter.onSnapshot(ref,options,s=>next({id:s.id,ref:s.ref,metadata:s.metadata,exists:s.exists(),data:()=>s.data()}),error);
}
