/* LDH OT planning R1 - candidate; same work_orders database, separate event stream. */
(function(){
'use strict';
const P0='planning_pending';
const isP0=o=>o&&o.status===P0;
let ctx=null,events=[],ready=false,role='',selected='',lastError='';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n};
const fmt=v=>v?new Date(v).toLocaleString('es-ES'):'—';
const orders=()=>window.WorkOrders?.orders||[];
const button=(text,fn)=>{const b=el('button',text,'wo-small-btn');b.type='button';b.addEventListener('click',fn);return b};
function event(kind,order,detail){
  if(!ctx||!ctx.auth.currentUser)throw Error('Conexión de avisos no disponible');
  const user=ctx.auth.currentUser;
  const id=kind+'_'+order.id+'_'+(globalThis.crypto?.randomUUID?.()||Date.now()+'_'+Math.random().toString(36).slice(2));
  return {id,kind,orderId:order.id,reference:order.reference||'',companyName:order.companyName||'',detail:String(detail||'').slice(0,2000),sender:role,recipient:role==='direccion'?'taller':'direccion',author:user.email||user.displayName||user.uid,authorUid:user.uid,createdAtMs:Date.now(),readAtMs:0,dismissedAtMs:0};
}
function eventForSave(row,previous){
 if(!previous&&isP0(row))return event('p0_created',row,'Nueva orden pendiente de planificación.');
 if(previous&&isP0(previous)&&!isP0(row))return event('activated',row,'Activada · entrega '+row.deliveryDate+' · prioridad '+row.priority);
 if(previous&&!isP0(row)&&(previous.priority!==row.priority||previous.deliveryDate!==row.deliveryDate))return event('planning_changed',row,'Entrega: '+(previous.deliveryDate||'sin fecha')+' → '+(row.deliveryDate||'sin fecha')+' · prioridad: '+previous.priority+' → '+row.priority);
 return null;
}
async function publishOptional(row,previous){
 if(!ready||!previous||isP0(row)||isP0(previous))return;
 try{const item=eventForSave(row,previous);if(item)await ctx.setDoc(ctx.doc(ctx.col,item.id),{...item,createdAt:ctx.serverTimestamp()});}
 catch(e){console.warn('[LDH] Aviso adicional no guardado; la OT conserva el guardado original',e);}
}
async function send(orderId){
 const order=orders().find(o=>o.id===orderId);if(!order)return;
 const value=prompt('Aviso para '+(role==='direccion'?'Taller':'Dirección')+' · '+order.reference);
 if(!value||!value.trim())return;
 if(!ready){alert('Avisos sin conexión. No se ha enviado nada.');return}
 try{const item=event('message',order,value.trim());await ctx.setDoc(ctx.doc(ctx.col,item.id),{...item,createdAt:ctx.serverTimestamp()});}
 catch(e){alert('No se pudo enviar el aviso: '+e.message)}
}
async function mark(item,dismiss){
 if(!ready||item.recipient!==role)return;
 try{await ctx.setDoc(ctx.doc(ctx.col,item.id),{readAtMs:item.readAtMs||Date.now(),readBy:ctx.auth.currentUser.uid,...(dismiss?{dismissedAtMs:Date.now()}: {})},{merge:true});}
 catch(e){alert('No se pudo actualizar el aviso: '+e.message)}
}
function draw(){
 const root=document.getElementById('woPlanningR1');if(!root)return;
 const p0=orders().filter(isP0);
 const box=el('section');box.style.cssText='border:1px solid #d59b46;border-radius:12px;padding:12px;margin:12px 0;background:rgba(213,155,70,.07)';
 box.append(el('h3','PRIORIDAD 0 — PENDIENTE DE PLANIFICACIÓN ('+p0.length+')'));
 box.append(el('p','No autorizadas para fabricar. No forman parte de la cola de ejecución.'));
 if(!p0.length)box.append(el('p','No hay órdenes pendientes de planificación.'));
 for(const o of p0){
  const row=el('div');row.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid #8885;padding:9px 0';
  row.append(el('strong',o.reference+' · '+o.companyName+' · '+o.quantity+' uds.'));
  row.append(el('span',o.description+' · '+(o.deliveryDate||'Sin fecha')));
  if(role==='direccion'){
   row.append(button('Editar',()=>window.WorkOrders.openEdit(o.id)));
   row.append(button('Activar / planificar',()=>window.WorkOrders.openPlanningActivation(o.id)));
  }
  row.append(button('Aviso',()=>send(o.id)));
  box.append(row);
 }
 const messages=el('section');messages.style.cssText='border:1px solid #64748b;border-radius:12px;padding:12px;margin:12px 0';
 const incoming=events.filter(x=>x.recipient===role&&!x.dismissedAtMs);
 messages.append(el('h3','Avisos Dirección ↔ Taller ('+incoming.filter(x=>!x.readAtMs).length+' sin leer)'));
 messages.append(el('p',ready?'Sincronización de avisos conectada':('Avisos no disponibles'+(lastError?' · '+lastError:''))));
 const select=el('select');select.setAttribute('aria-label','Orden de trabajo para enviar aviso');
 const opt=el('option','Seleccionar OT');opt.value='';select.append(opt);
 for(const o of orders().filter(o=>isP0(o)||o.status==='pending')){const a=el('option',o.reference+' · '+o.companyName);a.value=o.id;select.append(a)}
 select.value=selected;select.onchange=()=>{selected=select.value};messages.append(select,button('Enviar aviso',()=>{if(select.value)send(select.value)}));
 const history=el('details');history.append(el('summary','Historial de avisos ('+events.length+')'));
 for(const item of events.filter(x=>x.sender===role||x.recipient===role).sort((a,b)=>b.createdAtMs-a.createdAtMs)){
  const row=el('div');row.style.cssText='padding:8px 0;border-top:1px solid #8885';
  row.append(el('strong',(item.sender==='direccion'?'DIRECCIÓN → TALLER':'TALLER → DIRECCIÓN')+' · '+item.reference));
  row.append(el('p',item.detail+' · '+item.author+' · '+fmt(item.createdAtMs)));
  row.append(el('small',item.dismissedAtMs?'Archivado · '+fmt(item.dismissedAtMs):item.readAtMs?'Leído · '+fmt(item.readAtMs):'Pendiente de lectura'));
  if(item.recipient===role&&!item.dismissedAtMs){if(!item.readAtMs)row.append(button('Marcar leído',()=>mark(item,false)));row.append(button('Quitar aviso',()=>mark(item,true)));messages.append(row)}
  const copy=el('div',item.reference+' · '+item.detail+' · '+item.author+' · '+fmt(item.createdAtMs)+' · '+(item.readAtMs?'Leído '+fmt(item.readAtMs):'Sin leer'));copy.style.padding='5px';history.append(copy);
 }
 messages.append(history);root.replaceChildren(box,messages);
}
function mount(args){
 if(ctx)return;ctx=args;role=args.role;
 args.onSnapshot(args.col,snap=>{events=snap.docs.map(d=>({id:d.id,...d.data()}));ready=true;lastError='';draw()},err=>{ready=false;lastError=err.message;draw()});
 draw();
}
window.LDHOTPlanning={P0,isP0,eventForSave,publishOptional,mount,draw};
})();