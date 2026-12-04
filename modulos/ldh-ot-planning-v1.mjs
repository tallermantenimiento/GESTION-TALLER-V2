/* LDH OT planificación R1. Domain and Firestore adapter; no localStorage writes. */
export const VERSION='OT-P0-R1';
export const isP0=o=>o?.status==='planning';
export const isActive=o=>o?.status==='pending'&&!o.archivedV2&&!o.cancellationPendingV1&&o.cancellationRequestV1?.status!=='pending';
const text=(v,max=4000)=>String(v??'').trim().slice(0,max);
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
const fail=m=>{throw new Error(m)};
export const isMember=role=>['direction','workshop','admin'].includes(role);
const direction=role=>role==='direction'||role==='admin';
const workshop=role=>role==='workshop'||role==='admin';
export function requireRole(actor,role){
  if(!actor?.uid||!isMember(actor.role)||(role==='direction'&&!direction(actor.role))||(role==='workshop'&&!workshop(actor.role)))fail('Perfil LDH sin permisos para esta operación.');
  return actor;
}
export function localDate(d=new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
export function validDate(v,optional=false){
  v=text(v,20);
  if(!v&&optional)return '';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v))fail('Introduce una fecha de entrega válida.');
  const d=new Date(v+'T00:00:00Z');
  if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==v)fail('Introduce una fecha de entrega válida.');
  return v;
}
export function attachmentLinks(items){
  const rows=Array.isArray(items)?items:String(items||'').split(/\r?\n/).filter(Boolean).map(line=>{
    const i=line.indexOf('|');return i>=0?{name:line.slice(0,i),url:line.slice(i+1)}:{name:'Documento',url:line};
  });
  if(rows.length>20)fail('Máximo 20 documentos por OT.');
  return rows.map(item=>{
    const url=new URL(text(item.url,1500));
    if(url.protocol!=='https:'||url.username||url.password)fail('Los documentos deben usar enlaces HTTPS sin credenciales.');
    return {name:text(item.name,160)||'Documento',url:url.href};
  });
}
export function editableFields(input,existing={},planning=false){
  const out={};
  for(const [key,max] of Object.entries({companyId:200,companyName:250,identification:300,description:4000,material:4000,ral:100})){
    if(has(input,key))out[key]=text(input[key],max);
  }
  if(has(input,'quantity')){
    const n=Number(input.quantity);if(!Number.isInteger(n)||n<1||n>100000)fail('Cantidad inválida.');out.quantity=n;
  }
  if(has(input,'ironType'))out.ironType=input.ironType==='galvanizado'?'galvanizado':'negro';
  if(has(input,'primer'))out.primer=!!input.primer;
  if(has(input,'deliveryDate'))out.deliveryDate=validDate(input.deliveryDate,planning);
  const merged={...existing,...out};
  if(!merged.companyId||!merged.companyName)fail('Selecciona una empresa receptora del Stock.');
  if(!merged.description)fail('Escribe la descripción del trabajo.');
  if(!Number.isInteger(Number(merged.quantity))||Number(merged.quantity)<1)fail('La cantidad debe ser como mínimo 1.');
  validDate(merged.deliveryDate,planning);
  if(planning&&!text(merged.identification))fail('Escribe el nombre del trabajo.');
  if(has(out,'identification')){
    out.workIdentification=out.identification;out.workLabel=out.identification;
    if(existing.reference){out.displayReference=out.identification?existing.reference+' ('+out.identification+')':existing.reference;out.display_ref=out.displayReference;}
  }
  return out;
}
export function nextReference(meta,date){
  const code=validDate(date).replaceAll('-','').slice(2);
  const seq=meta.referenceDate===code?Math.max(0,Number(meta.referenceSeq)||0)+1:1;
  return {reference:'OT-'+code+'-'+String(seq).padStart(3,'0'),referenceDate:code,referenceSeq:seq};
}
export function createPlanning(input,actor,reference,id,now){
  requireRole(actor,'direction');
  const date=validDate(input.entryDate||localDate());
  const fields=editableFields({...input,deliveryDate:input.deliveryDate||'',quantity:input.quantity??1},{},true);
  const requester=text(input.requester,250);if(!requester)fail('Indica el departamento o persona solicitante.');
  return {...fields,id,reference,entryDate:date,priority:0,status:'planning',createdBy:'direccion',
    displayReference:reference+' ('+fields.identification+')',display_ref:reference+' ('+fields.identification+')',
    planningV1:{version:1,requester,attachments:attachmentLinks(input.attachments),createdByUid:actor.uid,createdAtMs:now,activatedAtMs:0,activatedByUid:''},
    workflowState:'',workflowStateV2:'',inProgress:false,startedAtMs:0,archivedV2:false,
    phaseFlowV2:{fabricacion:0,pintura:0,almacen:0,entregado:0},workflowHistoryV2:[],createdAtMs:now,updatedAtMs:now};
}
export function queuePositions(rows,target,desired){
  const others=rows.filter(o=>isActive(o)&&o.id!==target.id).sort((a,b)=>
    Number(a.priority)-Number(b.priority)||String(a.deliveryDate||'9999').localeCompare(String(b.deliveryDate||'9999'))||Number(a.createdAtMs)-Number(b.createdAtMs)||String(a.id).localeCompare(String(b.id)));
  const p=Number(desired);
  if(!Number.isInteger(p)||p<1||p>others.length+1)fail('La cola ha cambiado. Selecciona de nuevo una prioridad válida (1–'+(others.length+1)+').');
  others.splice(p-1,0,target);
  return others.map((o,i)=>({id:o.id,priority:i+1})).filter(x=>x.id===target.id||Number(rows.find(o=>o.id===x.id)?.priority)!==x.priority);
}
export function planChange(rows,current,input,actor,now,{activate=false}={}){
  requireRole(actor,'direction');
  if(!current||(!isP0(current)&&!isActive(current)))fail('La orden ya no está disponible para esta operación.');
  if(activate&&(!isP0(current)||Number(current.priority)!==0))fail('La orden ya está activada o no es P0.');
  const p0=isP0(current),fields=editableFields(input,current,p0&&!activate);
  const patch={...fields,updatedAtMs:now},events=[];
  if(p0){
    const planning={...current.planningV1};
    if(has(input,'requester')){planning.requester=text(input.requester,250);if(!planning.requester)fail('Indica el solicitante.');}
    if(has(input,'attachments'))planning.attachments=attachmentLinks(input.attachments);
    patch.planningV1=planning;
    if(!activate){patch.status='planning';patch.priority=0;}
  }
  if(activate){
    patch.deliveryDate=validDate(input.deliveryDate);
    if(!current.companyId||!current.companyName||!current.description)fail('Completa los datos de la OT antes de activarla.');
    patch.status='pending';patch.priority=Number(input.priority);
    patch.planningV1={...patch.planningV1,activatedAtMs:now,activatedByUid:actor.uid};
    events.push({type:'planning_activated',previousPriority:0,newPriority:patch.priority});
  }else if(!p0&&has(input,'priority')){
    patch.priority=Number(input.priority);
    if(patch.priority!==Number(current.priority))events.push({type:'priority_changed',previousPriority:Number(current.priority),newPriority:patch.priority});
  }
  if(has(patch,'deliveryDate')&&patch.deliveryDate!==String(current.deliveryDate||''))events.push({type:'delivery_date_changed',previousDate:String(current.deliveryDate||''),newDate:patch.deliveryDate});
  const queue=activate||(!p0&&has(input,'priority')&&Number(input.priority)!==Number(current.priority))?queuePositions(rows,{...current,...patch},patch.priority):[];
  return {patch,events,queue};
}
export function makeEvent(id,type,order,actor,now,detail={}){
  requireRole(actor);
  const sender=type==='workshop_message'?'workshop':'direction';
  if(sender==='direction')requireRole(actor,'direction');else requireRole(actor,'workshop');
  const target=sender==='direction'?'workshop':'direction';
  return {...detail,id,type,orderId:order.id,reference:order.reference,orderName:text(order.identification||order.description,300),authorUid:actor.uid,authorName:text(actor.name,200)||actor.uid,sender,target,createdAtMs:now,readBy:{}};
}
export const isMessage=e=>e?.type==='direction_message'||e?.type==='workshop_message';
export function isRecipient(event,actor){return !!actor?.uid&&event.authorUid!==actor.uid&&(actor.role===event.target||actor.role==='admin');}
export function unreadCount(events,id,actor){return events.filter(e=>e.orderId===id&&isMessage(e)&&isRecipient(e,actor)&&!e.readBy?.[actor.uid]).length;}
export function alertFromEvent(e){
  const names={planning_created:'NUEVA OT PENDIENTE DE PLANIFICACIÓN',planning_activated:'ORDEN DE TRABAJO ACTIVADA',direction_message:'NUEVO AVISO DE DIRECCIÓN',workshop_message:'NUEVO AVISO DEL TALLER',priority_changed:'CAMBIO DE PRIORIDAD',delivery_date_changed:'CAMBIO DE FECHA DE ENTREGA'};
  const detail=isMessage(e)?e.message:e.type==='planning_activated'||e.type==='priority_changed'?'Prioridad '+e.previousPriority+' → Prioridad '+e.newPriority:e.type==='delivery_date_changed'?(e.previousDate||'Sin fecha')+' → '+(e.newDate||'Sin fecha'):e.orderName;
  return {id:'ot-r1|'+e.id,kind:isMessage(e)?'message':e.type==='planning_created'?'planning':'priority',title:names[e.type]||e.type,subtitle:e.reference+' — '+detail,icon:isMessage(e)?'✉':e.type==='planning_created'?'P0':'↕',orderRank:3,href:'modulos/agenda_diaria.html?otR1='+encodeURIComponent(e.orderId)+(isMessage(e)?'&otR1Message='+encodeURIComponent(e.id):'')+'#orders'};
}
export function receiptDocId(id){
  const encoded=encodeURIComponent(String(id??''));if(!encoded||encoded.length>1450)fail('Identificador de alerta inválido.');return encoded;
}
export function visibleAlerts(rows,receipts){
  const seen=new Set();return rows.filter(r=>r?.id&&!seen.has(r.id)&&seen.add(r.id)&&!receipts?.[r.id]?.deletedAtMs).map(r=>({...r,read:!!receipts?.[r.id]?.readAtMs}));
}
export function receiptPatch(id,action,now){
  if(!['read','delete'].includes(action))fail('Acción de alerta no permitida.');
  return {alertId:id,readAtMs:now,...(action==='delete'?{deletedAtMs:now}:{})};
}
export class OtStore{
  constructor(fs,db,actorProvider){this.fs=fs;this.db=db;this.actorProvider=actorProvider;}
  base(){return this.fs.doc(this.db,'taller_data','work_orders');}
  col(name){return this.fs.collection(this.db,'taller_data','work_orders',name);}
  order(id){return this.fs.doc(this.col('orders'),id);}
  event(id){return this.fs.doc(this.col('ot_events_v1'),id);}
  profile(uid){return this.fs.collection(this.db,'taller_data','work_orders','alert_profiles_v1',uid,'receipts');}
  async actor(role){return requireRole(await this.actorProvider(),role);}
  async assertEnabled(){
    const snap=await this.fs.getDocFromServer(this.fs.doc(this.col('ot_config_v1'),'security'));
    if(!snap.exists()||snap.data()?.version!==1||snap.data()?.enabled!==true)fail('R1 pendiente de habilitación segura en Firestore.');
  }
  async create(input,id){
    const actor=await this.actor('direction');await this.assertEnabled();
    const fs=this.fs,now=Date.now(),date=validDate(input.entryDate||localDate()),base=this.base(),ref=this.order(id),event=this.event('created_'+id);
    return fs.runTransaction(this.db,async tx=>{
      const [m,old,prior]=await Promise.all([tx.get(base),tx.get(ref),tx.get(event)]);
      if(old.exists()){
        if(prior.exists()&&old.data()?.planningV1?.createdByUid===actor.uid)return {id,...old.data()};
        fail('El identificador de OT ya existe.');
      }
      const seq=nextReference(m.data()||{},date);
      const row=createPlanning(input,actor,seq.reference,id,now);
      tx.set(base,{schemaVersion:1,referenceDate:seq.referenceDate,referenceSeq:seq.referenceSeq,updatedAt:fs.serverTimestamp()},{merge:true});
      tx.set(ref,{...row,updatedAt:fs.serverTimestamp()});
      tx.set(event,{...makeEvent('created_'+id,'planning_created',row,actor,now),createdAt:fs.serverTimestamp()});
      return row;
    });
  }
  async change(id,input,options={}){
    const actor=await this.actor('direction');await this.assertEnabled();
    const fs=this.fs,now=Date.now(),base=this.base(),op=options.opId||crypto.randomUUID();
    const before=await fs.getDocFromServer(base),revision=Number(before.data()?.queueRevisionV1)||0;
    const active=await fs.getDocsFromServer(fs.query(this.col('orders'),fs.where('status','==','pending')));
    const ids=[...new Set([id,...active.docs.map(d=>d.id)])];
    if(ids.length>450)fail('La cola excede el límite transaccional. Consulta con administración antes de activar.');
    const operationRef=this.fs.doc(this.col('ot_operations_v1'),op);
    return fs.runTransaction(this.db,async tx=>{
      const [meta,done,...snaps]=await Promise.all([tx.get(base),tx.get(operationRef),...ids.map(k=>tx.get(this.order(k)))]);
      if(done.exists()){
        if(done.data()?.orderId!==id||done.data()?.authorUid!==actor.uid)fail('Operación no válida.');
        const actual=snaps.find(d=>d.id===id);if(!actual?.exists())fail('La OT ya no existe.');
        return {id,...actual.data()};
      }
      if((Number(meta.data()?.queueRevisionV1)||0)!==revision)fail('La cola ha cambiado. Actualiza y vuelve a confirmar.');
      const rows=snaps.filter(d=>d.exists()).map(d=>({id:d.id,...d.data()})),current=rows.find(o=>o.id===id);
      if(!current)fail('La orden ya no existe.');
      if(options.expected!==undefined&&Number(current.updatedAtMs)!==Number(options.expected))fail('La OT ha cambiado en otro equipo. Cierra y abre de nuevo el formulario.');
      const plan=planChange(rows,current,input,actor,now,options);
      if(options.activate)plan.patch.planningV1={...plan.patch.planningV1,activationEventId:op+'_planning_activated'};
      const final={...current,...plan.patch};
      for(const q of plan.queue)if(q.id!==id)tx.update(this.order(q.id),{priority:q.priority,updatedAtMs:now,updatedAt:fs.serverTimestamp()});
      tx.update(this.order(id),{...plan.patch,updatedAt:fs.serverTimestamp()});
      tx.set(base,{queueRevisionV1:revision+1,updatedAt:fs.serverTimestamp()},{merge:true});
      for(const e of plan.events){
        const eid=op+'_'+e.type;const {type,...detail}=e;
        tx.set(this.event(eid),{...makeEvent(eid,type,final,actor,now,detail),createdAt:fs.serverTimestamp()});
        if(type==='priority_changed'||type==='planning_activated'){
          const nid='notice_priority_'+op;
          tx.set(fs.doc(this.col('notifications'),nid),{id:nid,type:'priority_changed',orderId:id,reference:final.reference,companyName:final.companyName,description:final.description,previousPriority:detail.previousPriority,newPriority:detail.newPriority,createdAtMs:now,createdAt:fs.serverTimestamp(),sourceClientId:'direction_r1_'+actor.uid,otR1EventId:eid});
        }
      }
      tx.set(operationRef,{orderId:id,authorUid:actor.uid,createdAt:fs.serverTimestamp()});
      return final;
    });
  }
  async message(id,message,side,op){
    const actor=await this.actor(side);await this.assertEnabled();
    message=text(message);if(!message)fail('Escribe una instrucción o respuesta.');
    const fs=this.fs,now=Date.now(),eventRef=this.event(op),type=side==='direction'?'direction_message':'workshop_message';
    return fs.runTransaction(this.db,async tx=>{
      const [order,old]=await Promise.all([tx.get(this.order(id)),tx.get(eventRef)]);
      if(old.exists()){if(old.data()?.authorUid===actor.uid&&old.data()?.orderId===id&&old.data()?.message===message)return old.data();fail('Identificador de aviso duplicado.');}
      if(!order.exists()||(!isP0(order.data())&&!isActive(order.data())))fail('La OT no admite nuevos avisos.');
      const row=makeEvent(op,type,{id,...order.data()},actor,now,{message});
      tx.set(eventRef,{...row,createdAt:fs.serverTimestamp()});return row;
    });
  }
  async readMessage(id){
    const actor=await this.actor();await this.assertEnabled();
    const fs=this.fs,ref=this.event(id);
    return fs.runTransaction(this.db,async tx=>{
      const snap=await tx.get(ref);if(!snap.exists()||!isMessage(snap.data())||!isRecipient(snap.data(),actor))fail('No puedes marcar este mensaje como recibido.');
      const readBy=snap.data().readBy||{};if(!readBy[actor.uid])tx.update(ref,{readBy:{...readBy,[actor.uid]:Date.now()}});
    });
  }
  async manageAlerts(ids,action){
    const actor=await this.actor();await this.assertEnabled();
    const unique=[...new Set(ids)];const fs=this.fs,now=Date.now();
    for(let i=0;i<unique.length;i+=400){
      const batch=fs.writeBatch(this.db);
      for(const id of unique.slice(i,i+400))batch.set(fs.doc(this.profile(actor.uid),receiptDocId(id)),receiptPatch(id,action,now),{merge:true});
      await batch.commit();
    }
  }
}
