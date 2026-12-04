import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../modulos/ldh-ot-planning-v1.mjs';
import {readFileSync} from 'node:fs';
const path='taller_data/work_orders';
const dir={uid:'director-1',name:'Dirección de pruebas',role:'direction'};
const shop={uid:'taller-1',name:'Taller de pruebas',role:'workshop'};
const other={uid:'taller-2',name:'Otro operario',role:'workshop'};
const copy=x=>structuredClone(x);
function fixture(){
  const data=new Map([[path,{referenceDate:'261204',referenceSeq:7,queueRevisionV1:1}],
    [path+'/ot_config_v1/security',{version:1,enabled:true}],
    [path+'/orders/a',{id:'a',reference:'OT-261204-005',status:'pending',priority:1,deliveryDate:'2026-12-10',companyId:'c',companyName:'Prueba',description:'Activo A',quantity:1,createdAtMs:1,updatedAtMs:1}],
    [path+'/orders/b',{id:'b',reference:'OT-261204-006',status:'pending',priority:2,deliveryDate:'2026-12-11',companyId:'c',companyName:'Prueba',description:'Activo B',quantity:1,createdAtMs:2,updatedAtMs:2}]]);
  const ref=(obj,...parts)=>{const p=[obj?.path||'',...parts].filter(Boolean).join('/');return {path:p,id:p.split('/').at(-1)};};
  const snap=(m,r)=>({id:r.id,exists:()=>m.has(r.path),data:()=>copy(m.get(r.path))});
  const apply=(m,r,v,merge)=>m.set(r.path,copy(merge?{...m.get(r.path),...v}:v));
  let conflict=false;
  const fs={
    doc:ref,collection:ref,where:(field,op,value)=>({field,op,value}),
    query:(r,q)=>({...r,q}),serverTimestamp:()=>Date.now(),
    getDocFromServer:async r=>snap(data,r),
    getDocsFromServer:async r=>({docs:[...data.keys()].filter(k=>k.startsWith(r.path+'/')&&k.split('/').length===r.path.split('/').length+1).filter(k=>!r.q||data.get(k)[r.q.field]===r.q.value).map(k=>snap(data,ref(null,k)))}),
    async runTransaction(db,fn){if(conflict){data.get(path).queueRevisionV1++;conflict=false;}const initial=new Map([...data].map(([k,v])=>[k,copy(v)])),writes=[];const tx={get:async r=>snap(initial,r),set:(r,v,o)=>writes.push([r,v,o?.merge]),update:(r,v)=>{if(!initial.has(r.path))throw Error('Missing document');writes.push([r,v,true]);}};const value=await fn(tx);writes.forEach(([r,v,m])=>apply(data,r,v,m));return value;},
    writeBatch(){const writes=[];return {set:(r,v,o)=>writes.push([r,v,o?.merge]),commit:async()=>writes.forEach(([r,v,m])=>apply(data,r,v,m))};}
  };
  return {data,fs,as:actor=>new D.OtStore(fs,{},async()=>actor),conflict:()=>{conflict=true;},
    orders:()=>[...data].filter(([k])=>k.startsWith(path+'/orders/')).map(([,v])=>v),
    events:()=>[...data].filter(([k])=>k.startsWith(path+'/ot_events_v1/')).map(([,v])=>v)};
}
const input={entryDate:'2026-12-04',companyId:'c',companyName:'Prueba',identification:'Estructura metálica',description:'Diseñar estructura de prueba',requester:'Logística',quantity:2,deliveryDate:'',attachments:'Plano | https://example.com/plano.pdf'};
test('P0 sin entrega: referencia única, prioridad cero, cola intacta e idempotencia',async()=>{
  const f=fixture(),s=f.as(dir);const before=copy(f.orders());
  const row=await s.create(input,'p0-test');
  assert.equal(row.reference,'OT-261204-008');assert.equal(row.status,'planning');assert.equal(row.priority,0);assert.equal(row.deliveryDate,'');
  assert.deepEqual(f.orders().filter(D.isActive),before);assert.equal(f.events().length,1);
  assert.equal((await s.create(input,'p0-test')).id,row.id);assert.equal(f.events().length,1);assert.equal(f.data.get(path).referenceSeq,8);
});
test('Editar P0 o recibir una instrucción no activa fabricación',async()=>{
  const f=fixture(),s=f.as(dir);await s.create(input,'p0-test');
  const edited=await s.change('p0-test',{deliveryDate:'2026-12-18',priority:2,description:'Revisión'},{opId:'edit-1'});
  assert.equal(edited.status,'planning');assert.equal(edited.priority,0);assert.equal(edited.deliveryDate,'2026-12-18');
  await s.message('p0-test','Calcula únicamente el material necesario.','direction','msg-dir');
  await s.message('p0-test','Calcula únicamente el material necesario.','direction','msg-dir');
  assert.equal(f.events().filter(D.isMessage).length,1);assert.equal(f.data.get(path+'/orders/p0-test').status,'planning');
  assert.deepEqual(f.orders().filter(D.isActive).map(o=>o.priority),[1,2]);
});
test('Comunicación bidireccional, autor, lectura individual e historial conservado',async()=>{
  const f=fixture(),s=f.as(dir),t=f.as(shop);await s.create(input,'p0-test');
  await s.message('p0-test','Calcula solo material','direction','msg-dir');
  await t.message('p0-test','Cálculo preparado, no se fabrica','workshop','msg-shop');
  assert.equal(D.unreadCount(f.events(),'p0-test',shop),1);assert.equal(D.unreadCount(f.events(),'p0-test',dir),1);
  await t.readMessage('msg-dir');
  assert.equal(D.unreadCount(f.events(),'p0-test',shop),0);assert.equal(D.unreadCount(f.events(),'p0-test',other),1);
  assert.equal(f.data.get(path+'/ot_events_v1/msg-dir').authorUid,dir.uid);
  assert.ok(f.data.get(path+'/ot_events_v1/msg-dir').readBy[shop.uid]);
  await assert.rejects(()=>s.readMessage('msg-dir'),/No puedes/);
  assert.equal(f.events().filter(D.isMessage).length,2);
});
test('Activación exige fecha, prioridad y rol; conserva número, documentos y avisos',async()=>{
  const f=fixture(),s=f.as(dir);const row=await s.create(input,'p0-test');await s.message(row.id,'Preparar diseño','direction','msg-dir');
  await assert.rejects(()=>s.change(row.id,{priority:2,deliveryDate:''},{activate:true,opId:'bad'}),/fecha/);
  await assert.rejects(()=>s.change(row.id,{priority:99,deliveryDate:'2026-12-18'},{activate:true,opId:'bad2'}),/prioridad/);
  await assert.rejects(()=>f.as(shop).change(row.id,{priority:2,deliveryDate:'2026-12-18'},{activate:true,opId:'bad3'}),/permisos/);
  const final=await s.change(row.id,{priority:2,deliveryDate:'2026-12-18'},{activate:true,opId:'activation'});
  assert.equal(final.id,row.id);assert.equal(final.reference,row.reference);assert.equal(final.status,'pending');assert.equal(final.priority,2);
  assert.deepEqual(final.planningV1.attachments,row.planningV1.attachments);assert.equal(final.planningV1.requester,'Logística');
  assert.equal(final.planningV1.activationEventId,'activation_planning_activated');
  assert.equal(f.data.get(path+'/orders/b').priority,3);
  assert.equal(f.events().filter(e=>e.type==='planning_activated').length,1);
  assert.equal(f.events().filter(D.isMessage).length,1);
  await s.change(row.id,{priority:2,deliveryDate:'2026-12-18'},{activate:true,opId:'activation'});
  assert.equal(f.events().filter(e=>e.type==='planning_activated').length,1);
  await assert.rejects(()=>s.change(row.id,{priority:1,deliveryDate:'2026-12-19'},{activate:true,opId:'duplicate'}),/ya está/);
});
test('Cambios de fecha/prioridad generan eventos independientes; cola concurrente aborta',async()=>{
  const f=fixture(),s=f.as(dir);await s.change('b',{priority:1,deliveryDate:'2026-12-15'},{opId:'move'});
  assert.equal(f.data.get(path+'/orders/b').priority,1);assert.equal(f.data.get(path+'/orders/a').priority,2);
  assert.deepEqual(f.events().map(x=>x.type).sort(),['delivery_date_changed','priority_changed']);
  assert.ok(f.data.get(path+'/notifications/notice_priority_move').otR1EventId);
  f.conflict();await assert.rejects(()=>s.change('a',{priority:1},{opId:'race'}),/cola ha cambiado/);
  assert.equal(f.data.get(path+'/orders/a').priority,2);
});
test('Alertas leídas/eliminadas se sincronizan por UID y no borran eventos ni OT',async()=>{
  const f=fixture(),s=f.as(dir),pc=f.as(shop),casa=f.as(shop),another=f.as(other);
  await s.create(input,'p0-test');await s.message('p0-test','Solo calcular','direction','msg-dir');
  const alerts=f.events().map(D.alertFromEvent),id=alerts[1].id;
  await pc.manageAlerts([id],'read');
  const receiptPath=path+'/alert_profiles_v1/'+shop.uid+'/receipts/'+D.receiptDocId(id);
  const getReceipts=async store=>Object.fromEntries((await f.fs.getDocsFromServer(store.profile(shop.uid))).docs.map(d=>[d.data().alertId,d.data()]));
  assert.equal(D.visibleAlerts(alerts,await getReceipts(casa)).find(x=>x.id===id).read,true);
  await casa.manageAlerts([id],'delete');assert.equal(D.visibleAlerts(alerts,await getReceipts(pc)).some(x=>x.id===id),false);
  await pc.manageAlerts([id],'read');assert.ok(f.data.get(receiptPath).deletedAtMs);
  assert.equal((await f.fs.getDocsFromServer(another.profile(other.uid))).docs.length,0);
  assert.equal(D.visibleAlerts([alerts[0],alerts[0]],{}).length,1);
  assert.equal(f.events().length,2);assert.equal(f.data.get(path+'/orders/p0-test').status,'planning');
});
test('Bloqueo de escrituras sin habilitación, rol incorrecto o documentos inválidos',async()=>{
  const f=fixture();f.data.get(path+'/ot_config_v1/security').enabled=false;
  await assert.rejects(()=>f.as(dir).create(input,'p0-test'),/habilitación/);
  f.data.get(path+'/ot_config_v1/security').enabled=true;
  await assert.rejects(()=>f.as(shop).create(input,'p0-test'),/permisos/);
  assert.throws(()=>D.validDate('2026-02-31'),/fecha/);
  assert.throws(()=>D.attachmentLinks('javascript:alert(1)'),/HTTPS/);
  assert.throws(()=>D.attachmentLinks('https://user:pass@example.com/'),/HTTPS/);
  assert.equal(f.events().length,0);
});
test('Integración: módulos reales mantienen estado separado y no usan localStorage para recibos',()=>{
  const agenda=readFileSync(new URL('../modulos/agenda_diaria.html',import.meta.url),'utf8'),direction=readFileSync(new URL('../modulos/stock_informativo_compras_core.html',import.meta.url),'utf8'),home=readFileSync(new URL('../index.html',import.meta.url),'utf8'),service=readFileSync(new URL('../modulos/ldh-ot-planning-v1.mjs',import.meta.url),'utf8');
  for(const s of [agenda,direction]){assert.match(s,/priority: o\.status==='planning' \? 0/);assert.match(s,/Pendientes de planificación — P0/);assert.match(s,/\.filter\(o=>o\.status === 'pending'/);assert.match(s,/queueRevisionV1:increment\(1\)/);}
  assert.match(home,/Marcar todas como leídas/);assert.match(home,/Limpiar todas las alertas/);assert.match(home,/otR1EventId/);
  assert.doesNotMatch(service,/localStorage\./);
});
