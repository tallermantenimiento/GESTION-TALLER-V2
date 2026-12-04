/* LDH OT planning R27 - technical preparation of priority zero orders; same work_orders database, separate event stream. */
(function(){
'use strict';
const P0='planning_pending';
const isP0=o=>o&&o.status===P0;
let ctx=null,events=[],ready=false,role='',lastError='';
const withdrawing=new Set();
const reading=new Set();
const openConversations=new Set();
const launchParams=new URLSearchParams(location.search);const launchChat=launchParams.get('ldhKind')==='communication'?launchParams.get('ldhTarget'):null;let launchOpened=false;
const chatDrafts=new Map(), chatSending=new Set();
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n};
const fmt=v=>v?new Date(v).toLocaleString('es-ES'):'—';
const readLabel=item=>item.readAtMs?'✓ Leído por '+(item.recipient==='direccion'?'Dirección':'Taller')+' · '+fmt(item.readAtMs):'Pendiente de lectura';
const receipt=item=>{const n=el('div',item.withdrawnAtMs?'Retirado · '+fmt(item.withdrawnAtMs):readLabel(item));const read=!!item.readAtMs&&!item.withdrawnAtMs;n.style.cssText='display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:6px 0;padding:6px 10px;border-radius:6px;font-size:13px;font-weight:850;line-height:1.4;overflow-wrap:anywhere;white-space:normal;background:'+(read?'#dcfce7':'#f1f5f9')+';color:'+(read?'#14532d':'#475569')+';border:1px solid '+(read?'#22c55e':'#94a3b8');return n};
const senderLabel=item=>(item.sender==='direccion'?'DIRECCIÓN':'TALLER');
const senderBadge=item=>{const n=el('div',item.sender===role?'ENVIADO':'RECIBIDO');n.style.cssText='display:block;width:fit-content;max-width:100%;box-sizing:border-box;padding:5px 9px;border-radius:5px;font-size:13px;font-weight:900;line-height:1.4;overflow-wrap:anywhere;background:'+(item.sender==='direccion'?'#854d0e':'#075985')+';color:#fff';return n};
const orders=()=>window.WorkOrders?.orders||[];
const clean=v=>String(v??'').trim();
const description=o=>clean(o?.description)||'Trabajo sin descripción';
const eventDescription=item=>clean(item.orderDescription)||clean(orders().find(o=>o.id===item.orderId)?.description)||'Trabajo sin descripción';
const eventCompany=item=>clean(item.companyName)||clean(orders().find(o=>o.id===item.orderId)?.companyName);
const heading=(text)=>{const n=el('strong',text);n.style.cssText='display:block;font-size:16px;line-height:1.4;overflow-wrap:anywhere;white-space:pre-wrap';return n};
const metadata=(text)=>{const n=el('div',text);n.style.cssText='font-size:12px;opacity:.82;line-height:1.5;overflow-wrap:anywhere';return n};
const byReference=(a,b)=>clean(a.reference).localeCompare(clean(b.reference),'es',{numeric:true});
const planningOrders=rows=>rows.filter(isP0).sort((a,b)=>Number(a.createdAtMs||0)-Number(b.createdAtMs||0)||byReference(a,b));
const deliveryLabel=o=>{const raw=clean(o?.deliveryDate);const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);return raw?'Entrega: '+(match?match[3]+'/'+match[2]+'/'+match[1]:raw):'Sin fecha'};
const orderMetadata=o=>[o.reference,o.companyName,o.quantity!=null?o.quantity+' uds.':null,deliveryLabel(o)].filter(Boolean).join(' · ');
const button=(text,fn)=>{const b=el('button',text,'wo-small-btn');b.type='button';b.addEventListener('click',fn);return b};
// Dedicated action layout, isolated from legacy portal button positioning.
function noticeActions(){
 const actions=el('div',null,'ldh-planning-note-actions');
 actions.style.cssText='display:flex;flex-direction:row;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;gap:6px;clear:both;position:static;float:none;width:100%;min-width:0;max-width:100%;box-sizing:border-box;margin-top:8px';
 return actions;
}
function noticeAction(text,fn,danger=false){
 const b=button(text,fn);
 b.className+=' ldh-planning-note-action'+(danger?' ldh-planning-note-danger':'');
 return b;
}
function event(kind,order,detail){
  if(!ctx||!ctx.auth.currentUser)throw Error('Conexión de avisos no disponible');
  const user=ctx.auth.currentUser;
  const id=kind+'_'+order.id+'_'+(globalThis.crypto?.randomUUID?.()||Date.now()+'_'+Math.random().toString(36).slice(2));
  return {id,kind,orderId:order.id,reference:order.reference||'',companyName:order.companyName||'',orderDescription:clean(order.description),detail:String(detail||'').slice(0,2000),sender:role,recipient:role==='direccion'?'taller':'direccion',author:user.email||user.displayName||user.uid,authorUid:user.uid,createdAtMs:Date.now(),readAtMs:0,dismissedAtMs:0};
}
function eventForSave(row,previous){
 if(!previous&&isP0(row))return event('p0_created',row,'Nueva orden pendiente de planificación.');
 if(!previous&&!isP0(row))return event('activated',row,'Nueva orden activa · entrega '+row.deliveryDate+' · prioridad '+row.priority);
 if(previous&&!isP0(previous)&&isP0(row))return event('planning_deferred',row,'Orden devuelta a prioridad 0 · sin fecha de entrega · anterior: '+(previous.deliveryDate||'sin fecha')+' · prioridad anterior: '+previous.priority);
 if(previous&&isP0(previous)&&!isP0(row))return event('activated',row,'Activada · entrega '+row.deliveryDate+' · prioridad '+row.priority);
 if(previous&&!isP0(row)&&(previous.priority!==row.priority||previous.deliveryDate!==row.deliveryDate))return event('planning_changed',row,'Entrega: '+(previous.deliveryDate||'sin fecha')+' → '+(row.deliveryDate||'sin fecha')+' · prioridad: '+previous.priority+' → '+row.priority);
 return null;
}
async function publishOptional(row,previous){
 if(!ready||!previous||isP0(row)||isP0(previous))return;
 try{const item=eventForSave(row,previous);if(item)await ctx.setDoc(ctx.doc(ctx.col,item.id),{...item,createdAt:ctx.serverTimestamp()});}
 catch(e){console.warn('[LDH] Aviso adicional no guardado; la OT conserva el guardado original',e);}
}
async function send(orderId,inlineValue){
 const inline=typeof inlineValue==='string';
 const order=orders().find(o=>String(o.id)===String(orderId));
 if(!order){alert('La orden ya no está disponible. Actualiza el listado.');return;}
 if(!ready||!ctx?.auth?.currentUser){alert('Avisos sin conexión. No se ha enviado nada.');return;}
 const value=inline?inlineValue:prompt('Aviso para '+(role==='direccion'?'Taller':'Dirección')+' · '+description(order)+'\n'+order.reference+' · '+order.companyName);
 if(!value||!value.trim())return false;
 try{const item=event('message',order,value.trim());await ctx.setDoc(ctx.doc(ctx.col,item.id),{...item,createdAt:ctx.serverTimestamp()});return true;}
 catch(e){alert('No se pudo enviar el aviso: '+e.message);return false;}
}
async function mark(item,dismiss){
 const current=events.find(e=>e.id===item.id);
 if(!ready||!ctx?.auth?.currentUser||!current||current.withdrawnAtMs||current.recipient!==role)return;
 item=current;
 try{await ctx.setDoc(ctx.doc(ctx.col,item.id),{...(!item.readAtMs?{readAtMs:Date.now(),readBy:ctx.auth.currentUser.uid}:{}),...(dismiss?{dismissedAtMs:Date.now()}: {})},{merge:true});}
 catch(e){alert('No se pudo actualizar el aviso: '+e.message)}
}
// Manual messages are order instructions, independent of inbox dismissal.
function isInstruction(item){return item.kind==='message'&&['direccion','taller'].includes(item.sender)&&['direccion','taller'].includes(item.recipient)}
function canWithdraw(item){return !!(ready&&ctx?.auth?.currentUser?.uid&&isInstruction(item)&&!item.withdrawnAtMs&&item.sender===role&&item.authorUid===ctx.auth.currentUser.uid)}
async function withdraw(id){
 const item=events.find(x=>x.id===id);
 if(!item||!canWithdraw(item)||withdrawing.has(id))return;
 if(!confirm('¿Eliminar este aviso de la OT '+item.reference+'? Desaparecerá de las filas de Taller y Dirección. Se conservará constancia en el historial.'))return;
 withdrawing.add(id);
 try{
  const uid=ctx.auth.currentUser.uid;
  await ctx.setDoc(ctx.doc(ctx.col,id),{withdrawnAtMs:Date.now(),withdrawnBy:uid},{merge:true});
 }catch(e){alert('No se pudo eliminar el aviso: '+e.message)}
 finally{withdrawing.delete(id)}
}
function unreadEvents(){return events.filter(x=>x.recipient===role&&!x.withdrawnAtMs&&!x.dismissedAtMs&&!x.readAtMs)}
function updateHeader(){
 const b=document.getElementById('ldhPlanningNewAlerts');if(!b)return;
 const count=unreadEvents().filter(isInstruction).length;
 b.hidden=!count;
 b.textContent=count?'🔔 '+count+' '+(count===1?'AVISO NUEVO':'AVISOS NUEVOS')+' DE '+(role==='taller'?'DIRECCIÓN':'TALLER')+' · VER AHORA':'';
 b.style.setProperty('display',count?'inline-flex':'none','important');
 if(count){for(const [k,v] of Object.entries({'background':'#b91c1c','color':'#fff','border':'2px solid #fca5a5','font-size':'16px','font-weight':'900','padding':'10px 15px','border-radius':'8px','box-shadow':'0 0 0 3px #ef444455','white-space':'normal','line-height':'1.3','max-width':'100%','height':'auto','align-items':'center','cursor':'pointer'}))b.style.setProperty(k,v,'important');}
 b.setAttribute('aria-live','polite');
 b.setAttribute('aria-label',count+' nuevos avisos sin leer. Abrir avisos');
}
function openInbox(){
 if(role==='taller')window.LDH_agendaSwitchTabSafe?.('orders');
 else window.WorkOrders?.showPanel?.('orders');
 setTimeout(()=>{const ids=new Set(unreadEvents().filter(isInstruction).map(n=>String(n.orderId)));const target=Array.from(document.querySelectorAll('[data-ldh-order-notes]')).find(n=>ids.has(n.dataset.ldhOrderNotes));if(target){const p0=target.closest('#ldhPlanningP0Details');if(p0)p0.open=true;target.scrollIntoView({block:'center',behavior:'smooth'});}},150);
}
function notesFor(id){return events.filter(item=>isInstruction(item)&&!item.withdrawnAtMs&&String(item.orderId)===String(id)&&(item.sender===role||item.recipient===role)).sort((a,b)=>Number(a.createdAtMs||0)-Number(b.createdAtMs||0)||clean(a.id).localeCompare(clean(b.id)))}
function renderNotes(slot,id){
 const notes=notesFor(id);
 const key=String(id),draftKey=role+':'+(ctx?.auth?.currentUser?.uid||'')+':'+key;
 const oldArea=slot.querySelector('[data-ldh-chat-input]');const focused=oldArea===document.activeElement;const caret=focused?oldArea.selectionStart:null;
 const oldList=slot.querySelector('[data-ldh-chat-list]');const scroll=oldList?.scrollTop||0;const atBottom=!oldList||oldList.scrollHeight-oldList.clientHeight-scroll<40;
 const list=el('div');list.style.cssText='display:flex;flex-direction:column;gap:6px;margin-top:8px;white-space:normal;font-family:system-ui,sans-serif;text-align:left;min-width:0;font-weight:400;max-height:340px;overflow-y:auto;overflow-x:hidden;padding:4px;box-sizing:border-box';list.dataset.ldhChatList='1';
 for(const item of notes){
  const fromDirection=item.sender==='direccion',own=item.sender===role;
  const note=el('div');
  note.style.cssText='border:1px solid '+(fromDirection?'#d29a31':'#4899cb')+';border-left:4px solid '+(fromDirection?'#c4871c':'#267cad')+';background:'+(fromDirection?'#fff1c8':'#e2f2ff')+';color:'+(fromDirection?'#533700':'#153f60')+';border-radius:7px;padding:8px 9px;white-space:normal;overflow-wrap:anywhere;box-shadow:0 2px 3px #0001;min-width:0';
  note.style.alignSelf=own?'flex-end':'flex-start';note.style.width='92%';note.style.boxSizing='border-box';
  const route=fromDirection?'DIRECCIÓN → TALLER':'TALLER → DIRECCIÓN';
  const header=senderBadge(item);header.textContent=own?'ENVIADO A '+(role==='taller'?'DIRECCIÓN':'TALLER'):'RECIBIDO DE '+(fromDirection?'DIRECCIÓN':'TALLER');
  if(!own&&!item.readAtMs){note.style.border='2px solid #dc2626';note.style.borderLeftWidth='6px';}
  const detail=el('div',item.detail);detail.style.cssText='margin:5px 0;font-size:13px;font-weight:650;line-height:1.4;white-space:pre-wrap;overflow-wrap:anywhere';
  const status=receipt(item);
  note.append(header,detail,metadata('Enviado: '+fmt(item.createdAtMs)),status);
  const actions=noticeActions();
  // Read receipts are automatic when the recipient opens communications.
  if(canWithdraw(item))actions.append(noticeAction('Eliminar aviso',()=>withdraw(item.id),true));
  if(actions.childElementCount)note.append(actions);
  list.append(note);
 }
 if(!notes.length)list.append(metadata('Todavía no hay comunicaciones.'));
 const unread=notes.filter(x=>x.recipient===role&&!x.readAtMs).length;
 const sent=notes.filter(x=>x.sender===role),confirmed=sent.filter(x=>x.readAtMs).length;
 const conversation=el('details');conversation.open=openConversations.has(key);
 conversation.style.cssText='margin-top:8px;max-width:100%;min-width:0;white-space:normal';
 const summary=el('summary','');summary.style.cssText='cursor:pointer;list-style-position:inside;padding:8px 10px;border-radius:7px;border:1px solid '+(unread?'#fca5a5':'#52718d')+';background:'+(unread?'#b91c1c':'#cbddeb')+';color:'+(unread?'#fff':'#102b46')+';font:900 14px/1.5 system-ui,sans-serif;letter-spacing:.025em;line-height:1.6;overflow-wrap:anywhere;box-shadow:'+(unread?'0 0 0 2px #dc2626, 0 3px 9px rgba(185,28,28,.45)':'0 1px 3px rgba(0,0,0,.18)');
 summary.append(document.createTextNode('COMUNICACIONES ('+notes.length+')'));if(unread){const alertBadge=el('span','🔔 '+unread+(unread===1?' MENSAJE SIN LEER':' MENSAJES SIN LEER'));alertBadge.style.cssText='display:block;width:fit-content;max-width:100%;margin-top:5px;padding:4px 8px;border-radius:4px;background:#fff;color:#991b1b;font:900 14px/1.35 system-ui,sans-serif;letter-spacing:.025em;overflow-wrap:anywhere';summary.append(alertBadge);}
 if(sent.length){const count=el('span',' · '+sent.length+' enviados · ✓ '+confirmed+'/'+sent.length+' leídos');count.style.cssText='font-size:12px;font-weight:850;color:'+(unread?'#fff':confirmed===sent.length?'#166534':'#475569');summary.append(count);}
 const composer=el('div');composer.style.cssText='display:flex;flex-direction:column;gap:6px;padding:8px 0 0;min-width:0';
 const area=privateHelp(el('textarea'),'Escribir mensaje','Escribe una comunicación para la otra parte. No es una nota privada.');area.dataset.ldhChatInput='1';area.rows=3;area.maxLength=2000;area.placeholder='Escribir mensaje a '+(role==='taller'?'Dirección':'Taller')+'…';area.value=chatDrafts.get(draftKey)||'';area.style.cssText='box-sizing:border-box;width:100%;min-width:0;resize:vertical;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;color:#172033;font:13px/1.4 system-ui,sans-serif';
 const submit=privateHelp(button('➤ Enviar',async()=>{const value=area.value.trim();if(!value||chatSending.has(draftKey))return;chatSending.add(draftKey);submit.disabled=true;try{if(await send(key,value)){if((chatDrafts.get(draftKey)||'').trim()===value)chatDrafts.delete(draftKey);}}finally{chatSending.delete(draftKey);refreshNotes();}}),'Enviar comunicación','Envía el mensaje al portal destinatario y conserva su justificante.');
 const sync=()=>{submit.disabled=!ready||!ctx?.auth?.currentUser||!area.value.trim()||chatSending.has(draftKey);};area.addEventListener('input',()=>{chatDrafts.set(draftKey,area.value);sync();});sync();composer.append(area,submit);if(!ready)composer.append(metadata('Sin conexión · el borrador se conserva mientras permanezca abierta la página.'));
 conversation.append(summary,list,composer);
 conversation.addEventListener('toggle',()=>{
  if(!conversation.isConnected)return;
  if(!conversation.open){openConversations.delete(key);return;}
  openConversations.add(key);
  if(!ready||!ctx?.auth?.currentUser||document.visibilityState!=='visible'||!conversation.getClientRects().length)return;
  for(const item of notesFor(key)){
   if(item.recipient!==role||item.readAtMs||reading.has(item.id))continue;
   reading.add(item.id);
   Promise.resolve(mark(item,false)).finally(()=>reading.delete(item.id));
  }
 });
 slot.replaceChildren(conversation);
 if(conversation.open){list.scrollTop=atBottom?list.scrollHeight:scroll;if(focused){area.focus({preventScroll:true});area.setSelectionRange(caret,caret);}}
}

/* Private notes: browser IndexedDB, never included in LDH shared backups or order payloads. */
const privateOpen=new Set(),privateCache=new Map(),privateLoads=new Map();
let privateDB=null;
function privateScope(){const uid=ctx?.auth?.currentUser?.uid;return uid&&['taller','direccion'].includes(role)?role+':'+uid:null;}
function privateDatabase(){
 if(!privateDB)privateDB=new Promise((resolve,reject)=>{const req=indexedDB.open('LDH_Private_OT_Notes_V1',1);req.onupgradeneeded=()=>req.result.createObjectStore('notes');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
 return privateDB;
}
async function privateRead(key){const db=await privateDatabase();return new Promise((resolve,reject)=>{const req=db.transaction('notes','readonly').objectStore('notes').get(key);req.onsuccess=()=>resolve(Array.isArray(req.result)?req.result:[]);req.onerror=()=>reject(req.error);});}
async function privateChange(key,change){
 const db=await privateDatabase();return new Promise((resolve,reject)=>{const tx=db.transaction('notes','readwrite'),store=tx.objectStore('notes'),req=store.get(key);let next;req.onsuccess=()=>{try{next=change(Array.isArray(req.result)?req.result:[]);if(next.length)store.put(next,key);else store.delete(key);}catch(e){tx.abort();reject(e);}};tx.oncomplete=()=>resolve(next);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Guardado cancelado'));});
}
function privateHelp(node,title,detail){node.dataset.helpTitle=title;node.dataset.help=detail;node.title=detail;return node;}
function renderPrivateNotes(slot,id){
 const scope=privateScope();if(!scope)return;
 const key=scope+':'+String(id);
 if(!privateCache.has(key)&&!privateLoads.has(key)){
  privateLoads.set(key,privateRead(key).then(rows=>{privateCache.set(key,rows);}).catch(e=>{privateCache.set(key,null);console.warn('[LDH notas internas]',e);}).finally(()=>{privateLoads.delete(key);refreshPrivateNotes();}));
 }
 const rows=privateCache.get(key);
 const d=el('details');d.dataset.ldhPrivateNotes=key;d.open=privateOpen.has(key);d.style.cssText='margin-top:7px;min-width:0;max-width:100%;white-space:normal;text-align:left';
 const summary=privateHelp(el('summary',rows===null?'NOTAS INTERNAS (POST-IT) · no disponibles':!rows?'NOTAS INTERNAS (POST-IT) · …':'📝 NOTAS INTERNAS (POST-IT)'+(rows.length?' · '+rows.length:'')),'Notas internas','Recordatorios privados de este portal y usuario, guardados en este navegador. No se envían a la otra parte.');
 const active=!!rows?.length;summary.style.cssText='cursor:pointer;padding:7px 9px;border-radius:7px;font:900 14px/1.5 system-ui,sans-serif;letter-spacing:.025em;overflow-wrap:anywhere;border:1px solid '+(active?'#b45309':'#d6b653')+';background:'+(active?'#fde68a':'#fff7cc')+';color:#78350f';
 d.append(summary);d.addEventListener('toggle',()=>{if(d.open)privateOpen.add(key);else privateOpen.delete(key);});
 const panel=el('div');panel.style.cssText='padding:9px;margin-top:5px;border:1px solid #d97706;border-radius:7px;background:#fffbeb;color:#78350f;white-space:normal;overflow-wrap:anywhere;font:13px/1.5 system-ui,sans-serif';
 panel.append(metadata('PRIVADAS · '+(role==='direccion'?'DIRECCIÓN':'CENTRAL LDH')+' · Este navegador'));
 const save=async(change)=>{try{if(privateScope()!==scope)throw Error('La sesión ha cambiado');const next=await privateChange(key,change);privateCache.set(key,next);privateOpen.add(key);refreshPrivateNotes();}catch(e){alert('No se pudo guardar la nota interna: '+e.message);}};
 function editor(existing){
  if(panel.querySelector('textarea'))return;
  const area=el('textarea');area.value=existing?.text||'';area.maxLength=4000;area.rows=3;area.placeholder='Escribe un recordatorio interno…';area.style.cssText='width:100%;box-sizing:border-box;resize:vertical;margin:6px 0;padding:7px;background:#fff;color:#422006;border:1px solid #d97706;border-radius:5px';
  const actions=noticeActions();const form=el('div');const ok=privateHelp(button('Guardar nota',async()=>{const text=area.value.trim();if(!text){area.focus();return;}ok.disabled=true;await save(list=>existing?list.map(n=>n.id===existing.id?{...n,text,updatedAtMs:Date.now()}:n):[...list,{id:crypto.randomUUID?.()||Date.now()+'_'+Math.random(),text,createdAtMs:Date.now(),updatedAtMs:Date.now()}]);ok.disabled=false;}),'Guardar nota','Guarda este recordatorio privado.');
  actions.append(ok,button('Cancelar',()=>form.remove()));form.append(area,actions);panel.append(form);area.focus();
 }
 if(rows===null)panel.append(el('p','No se puede acceder al almacenamiento privado de este navegador.'));
 else if(!rows)panel.append(el('p','Cargando notas…'));
 else{
  for(const n of rows){const item=el('div');item.style.cssText='border-top:1px solid #e6c982;padding:7px 0';const t=el('div',n.text);t.style.whiteSpace='pre-wrap';item.append(t,metadata(fmt(n.updatedAtMs||n.createdAtMs)));const actions=noticeActions();actions.append(privateHelp(button('Editar nota',()=>editor(n)),'Editar nota','Modifica el recordatorio privado.'),privateHelp(noticeAction('Eliminar nota',()=>{if(confirm('¿Eliminar esta nota interna?'))save(list=>list.filter(x=>x.id!==n.id));},true),'Eliminar nota','Borra únicamente este recordatorio privado.'));item.append(actions);panel.append(item);}
  if(!rows.length)panel.append(metadata('No hay notas internas.'));
  panel.append(privateHelp(button('+ Añadir nota',()=>editor(null)),'Añadir nota','Crea un recordatorio privado asociado a esta OT.'));
 }
 d.append(panel);slot.append(d);
}
function refreshPrivateNotes(){
 for(const slot of document.querySelectorAll('[data-ldh-order-notes]')){
  const id=slot.dataset.ldhOrderNotes;
  const row=slot.closest('tr');
  const priorityRow=slot.parentElement?.parentElement;
  const target=row?(row.querySelector('td.wo-desc')||row.cells?.[row.cells.length-1]):priorityRow;
  if(!target){slot.querySelector('[data-ldh-private-notes]')?.remove();renderPrivateNotes(slot,id);continue;}
  let host=Array.from(target.children).find(n=>n.dataset.ldhPostitHost===id);
  if(!host){host=el('div');host.dataset.ldhPostitHost=id;host.style.cssText='display:block;flex:0 1 240px;min-width:0;width:fit-content;max-width:100%;margin:12px 0 4px;clear:both';target.append(host);}
  slot.querySelector('[data-ldh-private-notes]')?.remove();
  host.replaceChildren();renderPrivateNotes(host,id);
 }
}
window.addEventListener('focus',()=>{privateCache.clear();refreshPrivateNotes();});

function refreshNotes(){
 if(launchChat&&!launchOpened){const slots=Array.from(document.querySelectorAll('[data-ldh-order-notes]'));const slot=slots.find(n=>n.dataset.ldhOrderNotes===launchChat);if(slot){const p0=slot.closest('#ldhPlanningP0Details');if(p0)p0.open=true;openConversations.add(launchChat);launchOpened=true;setTimeout(()=>{const current=Array.from(document.querySelectorAll('[data-ldh-order-notes]')).find(n=>n.dataset.ldhOrderNotes===launchChat);current?.scrollIntoView({block:'center',behavior:'smooth'});},200);}}
 for(const b of document.querySelectorAll('button')){if(/^Avisar a (Dirección|Taller)$/i.test(b.textContent.trim())){b.hidden=true;b.style.setProperty('display','none','important');}}
 for(const slot of document.querySelectorAll('[data-ldh-order-notes]'))renderNotes(slot,slot.dataset.ldhOrderNotes);
 refreshPrivateNotes();
}
function draw(){
 updateHeader();
 const root=document.getElementById('woPlanningR1');if(!root)return;
 const p0=planningOrders(orders()).filter(o=>role!=='direccion'||(!o.cancellationPendingV1&&o.cancellationRequestV1?.status!=='pending'));
 const box=el('details');box.id='ldhPlanningP0Details';box.open=!!root.querySelector('#ldhPlanningP0Details')?.open||(!launchOpened&&!!launchChat&&p0.some(o=>String(o.id)===launchChat));
 box.style.cssText='border:2px solid #d97706;border-radius:12px;padding:12px;margin:16px 0;background:#fffbeb;color:#78350f';
 const p0Unread=p0.reduce((n,o)=>n+notesFor(o.id).filter(item=>item.recipient===role&&!item.readAtMs).length,0);
 const summary=el('summary','PRIORIDAD 0 — PENDIENTE DE PLANIFICACIÓN ('+p0.length+')'+'');summary.style.cssText='cursor:pointer;font-size:17px;font-weight:900;line-height:1.5;overflow-wrap:anywhere;background:#92400e;color:#fff;padding:12px;border-radius:7px';
 if(p0Unread){const alert=el('span','🔔 '+p0Unread+(p0Unread===1?' MENSAJE SIN LEER':' MENSAJES SIN LEER'));alert.style.cssText='display:inline-block;margin:4px 8px;padding:6px 12px;border:2px solid #fca5a5;border-radius:6px;background:#b91c1c;color:white;font:900 15px/1.4 system-ui,sans-serif;box-shadow:0 0 0 2px #dc2626';summary.append(alert);}box.append(summary);
 box.append(el('p','No autorizadas para fabricar. No forman parte de la cola de ejecución.'));
 if(!p0.length)box.append(el('p','No hay órdenes pendientes de planificación.'));
 for(const o of p0){
  const row=el('div');row.style.cssText='display:flex;align-items:flex-start;gap:10px;flex-wrap:wrap;border:1px solid #d6ad70;border-left:5px solid #b45309;border-radius:9px;background:#fff;padding:12px;margin:10px 0;color:#422006';
  const identity=el('div');identity.style.cssText='flex:1 1 270px;min-width:0';
  const ref=el('strong',clean(o.reference)||'Sin referencia');ref.style.cssText='display:block;width:fit-content;max-width:100%;background:#78350f;color:#fff;padding:5px 9px;border-radius:5px;font-size:15px;font-weight:900;letter-spacing:.025em;overflow-wrap:anywhere;margin-bottom:6px';
  identity.append(ref,heading(description(o)),metadata([o.companyName,o.quantity!=null?o.quantity+' uds.':null,deliveryLabel(o)].filter(Boolean).join(' · ')));
  const noteSlot=el('div');noteSlot.dataset.ldhOrderNotes=String(o.id);identity.append(noteSlot);
  row.append(identity);
  if(role==='direccion'){
   row.append(button('Editar',()=>window.WorkOrders.openEdit(o.id)));
   row.append(button('Activar / planificar',()=>window.WorkOrders.openPlanningActivation(o.id)));
   const cancel=button('Anular',()=>window.WorkOrders.cancelOrder(o.id));cancel.style.cssText+=';color:#991b1b;border:1px solid #dc2626;background:#fef2f2';row.append(cancel);
  }
  if(role==='taller'){
   if(o.cancellationPendingV1||o.cancellationRequestV1?.status==='pending'){identity.append(metadata('ANULACIÓN PENDIENTE · Dirección ha solicitado anular esta OT'));box.append(row);continue;}
   row.append(button('Editar / configurar',()=>window.WorkOrders.openEdit(o.id)));
   const remove=button('Eliminar OT',()=>window.WorkOrders.approveCancellation(o.id));remove.style.cssText+=';color:#991b1b;border:1px solid #dc2626;background:#fef2f2';row.append(remove);
   if(o.compositeV1?.parts?.length>=2)row.append(button('Partidas ('+o.compositeV1.parts.length+')',()=>window.LDH_CompositeAgendaV1?.open(o.id)));
   else {row.append(button('Desglosar',()=>window.LDH_CompositeAgendaV1?.open(o.id)));row.append(button('Abrir Cálculo',()=>window.WorkOrders.sendToCalculation(o.id)));}
  }
  // Communications composer replaces the external send button.
  box.append(row);
 }
 const messages=el('section');messages.id='ldhPlanningInbox';messages.style.cssText='border:1px solid #64748b;border-radius:12px;padding:12px;margin:12px 0;scroll-margin-top:115px';
 const incoming=events.filter(x=>x.recipient===role&&!x.dismissedAtMs&&!x.withdrawnAtMs);
 const unread=incoming.filter(x=>!x.readAtMs).length;
 const inboxHeading=el('h3','AVISOS DIRECCIÓN ↔ TALLER');inboxHeading.style.cssText='font-size:17px;font-weight:900;margin:0 0 10px';
 const counter=el('div',unread?'🔔 '+unread+' '+(unread===1?'AVISO RECIBIDO SIN LEER':'AVISOS RECIBIDOS SIN LEER')+' · '+(role==='taller'?'DIRECCIÓN':'TALLER'):'✓ SIN AVISOS NUEVOS');counter.style.cssText='display:block;padding:12px;border-radius:8px;font-size:16px;font-weight:900;line-height:1.4;overflow-wrap:anywhere;background:'+(unread?'#b91c1c':'#e2e8f0')+';color:'+(unread?'#fff':'#334155');counter.setAttribute('aria-live','polite');
 if(unread){messages.style.border='2px solid #dc2626';}
 messages.append(inboxHeading,counter);
 messages.append(el('p',ready?'Sincronización de avisos conectada':('Avisos no disponibles'+(lastError?' · '+lastError:''))));
 if(!incoming.length)messages.append(metadata('No hay avisos recibidos pendientes.'));
 const history=el('details');history.id='ldhPlanningHistoryDetails';history.open=!!root.querySelector('#ldhPlanningHistoryDetails')?.open;history.append(el('summary','Historial de avisos ('+events.length+')'));
 for(const item of events.filter(x=>x.sender===role||x.recipient===role).sort((a,b)=>Number(b.recipient===role&&!b.readAtMs&&!b.withdrawnAtMs&&!b.dismissedAtMs)-Number(a.recipient===role&&!a.readAtMs&&!a.withdrawnAtMs&&!a.dismissedAtMs)||b.createdAtMs-a.createdAtMs)){
  const row=el('div',null,'ldh-planning-inbox-row');row.style.cssText='display:flex;flex-direction:column;align-items:stretch;gap:3px;box-sizing:border-box;min-width:0;max-width:100%;padding:10px 0;border-top:1px solid #8885;white-space:normal;overflow-wrap:anywhere';
  const route=item.sender==='direccion'?'DIRECCIÓN → TALLER':'TALLER → DIRECCIÓN';
  row.append(senderBadge(item),heading(eventDescription(item)),metadata([item.reference,eventCompany(item),route,fmt(item.createdAtMs)].filter(Boolean).join(' · ')));
  if(item.recipient===role&&!item.readAtMs&&!item.withdrawnAtMs){row.style.border='2px solid #ef4444';row.style.borderRadius='8px';row.style.padding='10px';row.style.marginTop='8px';}
  const detail=el('p',item.detail);detail.style.cssText='margin:7px 0;white-space:pre-wrap;overflow-wrap:anywhere';row.append(detail);
  row.append(receipt(item));if(item.dismissedAtMs)row.append(metadata('Archivado '+fmt(item.dismissedAtMs)));
  if(item.recipient===role&&!item.dismissedAtMs&&!item.withdrawnAtMs){
   const actions=noticeActions();
   if(!item.readAtMs)actions.append(noticeAction('Marcar leído',()=>mark(item,false)));
   actions.append(noticeAction('Quitar del buzón',()=>mark(item,true)));
   row.append(actions);messages.append(row);
  }
  const copy=el('div');copy.style.cssText='padding:8px 0;border-top:1px solid #8885';copy.append(senderBadge(item),heading(eventDescription(item)),metadata([item.reference,eventCompany(item),route,fmt(item.createdAtMs)].filter(Boolean).join(' · ')),el('div',item.withdrawnAtMs?'Aviso eliminado por el emisor':item.detail),receipt(item));history.append(copy);
 }
 messages.append(history);
 const execution=el('h3','TRABAJOS EN EJECUCIÓN · COLA ACTIVA','ldh-execution-banner');execution.id='ldhExecutionBanner';
 for(const [k,v] of Object.entries({'display':'block','background':'#1e40af','color':'#ffffff','border':'2px solid #60a5fa','border-radius':'8px','padding':'13px 15px','margin':'22px 0 8px','font-size':'17px','font-weight':'900','line-height':'1.4','box-sizing':'border-box','visibility':'visible','opacity':'1'}))execution.style.setProperty(k,v,'important');
 const activeIds=new Set(orders().filter(o=>!isP0(o)).map(o=>String(o.id)));const activeUnread=unreadEvents().filter(n=>isInstruction(n)&&activeIds.has(String(n.orderId))).length;if(activeUnread){const alert=el('span','🔔 '+activeUnread+(activeUnread===1?' MENSAJE SIN LEER':' MENSAJES SIN LEER'));alert.style.cssText='display:inline-block;margin-left:12px;padding:6px 12px;border:2px solid #fca5a5;border-radius:6px;background:#b91c1c;color:white;font:900 15px/1.4 system-ui,sans-serif';execution.append(alert);}root.replaceChildren(box,execution);refreshNotes();
}
function mountStockVisibility(args){
 const key='directionIronStockVisible';
 const b=document.getElementById('ldhDirectionStockToggle');
 let visible=false,loaded=false,busy=false;
 function render(){
  if(args.role==='direccion')document.documentElement.classList.toggle('ldh-direction-stock-visible',visible);
  if(b){b.disabled=!loaded||busy;b.textContent='Stock en Dirección: '+(loaded?(visible?'VISIBLE · Ocultar':'OCULTO · Mostrar'):'Sin confirmar');b.setAttribute('aria-pressed',String(visible));b.style.background=visible?'#166534':'#475569';}
 }
 render();
 args.onSnapshot(args.baseRef,snap=>{visible=snap.data()?.[key]===true;loaded=!snap.metadata?.fromCache;render();},err=>{loaded=false;visible=false;render();console.warn('[LDH] Visibilidad de stock no disponible',err);});
 if(b&&args.role==='taller')b.addEventListener('click',async()=>{if(!loaded||busy||!args.auth.currentUser)return;busy=true;render();try{await args.setDoc(args.baseRef,{[key]:!visible},{merge:true});}catch(e){alert('No se pudo cambiar la visibilidad: '+e.message);}finally{busy=false;render();}});
}
function mount(args){
 if(ctx)return;ctx=args;role=args.role;
 if(args.baseRef)mountStockVisibility(args);
 args.onSnapshot(args.col,snap=>{events=snap.docs.map(d=>({id:d.id,...d.data()}));ready=true;lastError='';draw()},err=>{ready=false;lastError=err.message;draw()});
 draw();
}
window.LDHOTPlanning={P0,isP0,eventForSave,publishOptional,mount,draw,send,refreshNotes,openInbox};
})();