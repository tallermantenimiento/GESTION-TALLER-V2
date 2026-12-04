/* LDH OT planificación: integración visual con Agenda, Dirección y portada. */
import * as D from './ldh-ot-planning-v1.mjs?v=1';
import {initializeApp,getApps} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut,getIdTokenResult,setPersistence,browserLocalPersistence} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import * as fs from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';
const mode=document.documentElement.dataset.ldhOtR1Mode;
const home=mode==='home',dir=mode==='direction',side=dir?'direction':'workshop';
const cfg={apiKey:'AIzaSyDGIfICSG_KE6QzmKHj3CzgvYeHaUcgARo',authDomain:'gestion-taller-2a439.firebaseapp.com',projectId:'gestion-taller-2a439',storageBucket:'gestion-taller-2a439.firebasestorage.app',messagingSenderId:'498579673950',appId:'1:498579673950:web:eb626781a5b509957db5cf'};
const app=getApps().find(a=>a.name==='ldh-ot-profile-v1')||initializeApp(cfg,'ldh-ot-profile-v1');
const auth=getAuth(app),db=fs.getFirestore(app);
const state={actor:null,enabled:false,rows:[],events:[],receipts:{},ordersReady:false,eventsReady:false,receiptsReady:false,status:'Comprobando perfil LDH…',unsub:[],epoch:0};
const $=id=>document.getElementById(id);
const e=(tag,txt='',cls='')=>{const el=document.createElement(tag);if(txt!=='')el.textContent=txt;if(cls)el.className=cls;return el;};
const btn=(txt,fn,cls='')=>{const el=e('button',txt,'ldh-r1-btn '+cls);el.type='button';el.addEventListener('click',fn);return el;};
const fmt=v=>v?String(v).split('-').reverse().join('/'):'Sin fecha';
const dateTime=v=>new Date(Number(v)||0).toLocaleString('es-ES');
const random=()=>crypto.randomUUID();
const actorProvider=async()=>{const u=auth.currentUser;if(!u||u.isAnonymous)throw Error('Conecta tu cuenta LDH.');const token=await getIdTokenResult(u);return {uid:u.uid,name:u.displayName||u.email||u.uid,role:token.claims.ldhRole};};
const store=new D.OtStore(fs,db,actorProvider);
const canRead=()=>state.enabled&&state.ordersReady&&state.eventsReady;
const profileReady=()=>!!state.actor&&state.enabled&&state.receiptsReady;
const canWrite=()=>canRead()&&(state.actor?.role===side||state.actor?.role==='admin');
const rowById=id=>state.rows.find(o=>o.id===id);
const W=()=>window.WorkOrders;
let visible=[],formOp='',formId='',formExpected,formBusy=false,dialogId='',dialogTarget='',messageOp='',messageText='',deepLinkHandled=false;
function emit(){
  if(home){window.dispatchEvent(new CustomEvent('ldh:ot-r1-change'));renderProfile();}
  else{renderPlanning();renderCounters();if(dialogId&&$('ldhOtDialog')?.open)renderDialogMessages();openDeepLink();}
}
function notify(text){const x=$('ldhOtR1Status');if(x)x.textContent=text;else alert(text);}
function stop(){state.unsub.forEach(fn=>fn());state.unsub=[];state.rows=[];state.events=[];state.receipts={};state.ordersReady=state.eventsReady=state.receiptsReady=false;state.enabled=false;state.actor=null;visible=[];}
async function begin(user){
  const epoch=++state.epoch;stop();state.status='Conecta tu cuenta LDH para planificación, avisos y alertas sincronizadas.';emit();
  if(!user||user.isAnonymous)return;
  try{
    const actor=await actorProvider();D.requireRole(actor);
    if(epoch!==state.epoch)return;
    state.actor=actor;await store.assertEnabled();if(epoch!==state.epoch)return;
    state.enabled=true;state.status='Perfil '+actor.name+' · '+actor.role;
    const listen=(ref,onData,onError)=>state.unsub.push(fs.onSnapshot(ref,{includeMetadataChanges:true},snap=>{if(epoch!==state.epoch||snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;onData(snap);emit();},error=>{if(epoch!==state.epoch)return;onError();state.status='No se ha podido sincronizar: '+error.code;emit();}));
    listen(store.col('orders'),snap=>{state.rows=snap.docs.map(d=>({...d.data(),id:d.id}));state.ordersReady=true;if(!home&&W())W().mergeFromCloud(state.rows);},()=>state.ordersReady=false);
    listen(store.col('ot_events_v1'),snap=>{state.events=snap.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.createdAtMs-b.createdAtMs||a.id.localeCompare(b.id));state.eventsReady=true;},()=>state.eventsReady=false);
    listen(store.profile(actor.uid),snap=>{state.receipts=Object.fromEntries(snap.docs.map(d=>[d.data().alertId,d.data()]));state.receiptsReady=true;},()=>state.receiptsReady=false);
    emit();
  }catch(error){if(epoch!==state.epoch)return;state.enabled=false;state.status=error.message||'Perfil sin permisos.';emit();}
}
function showLogin(){
  let d=$('ldhOtLoginDialog');
  if(!d){
    d=e('dialog','','ldh-r1-dialog');d.id='ldhOtLoginDialog';
    const f=e('form');const h=e('h3','Acceso personal LDH');
    const info=e('p','Usa tu cuenta de Firebase del taller o Dirección. El perfil identifica los avisos en todos tus ordenadores.');
    const email=e('input');email.type='email';email.autocomplete='username';email.required=true;email.placeholder='Correo';
    const pass=e('input');pass.type='password';pass.autocomplete='current-password';pass.required=true;pass.placeholder='Contraseña';
    const status=e('p','','ldh-r1-muted'),go=e('button','Entrar','ldh-r1-btn primary');go.type='submit';
    f.append(h,info,e('label','Correo'),email,e('label','Contraseña'),pass,status,go,btn('Cancelar',()=>d.close()));
    f.addEventListener('submit',async ev=>{ev.preventDefault();go.disabled=true;status.textContent='Conectando…';try{await setPersistence(auth,browserLocalPersistence);await signInWithEmailAndPassword(auth,email.value.trim(),pass.value);pass.value='';d.close();}catch(err){status.textContent='No se ha podido iniciar sesión: '+(err.code||err.message);}finally{pass.value='';go.disabled=false;}});
    d.append(f);document.body.append(d);
  }
  if(!d.open)d.showModal();
}
function renderProfile(){
  const place=$('ldhOtR1Profile');if(!place)return;
  const text=$('ldhOtR1Status')||e('span');text.id='ldhOtR1Status';
  text.textContent=state.status+(state.enabled&&(!state.ordersReady||!state.eventsReady||!state.receiptsReady)?' · sincronizando…':'');
  if(!place.contains(text))place.append(text);
  let control=$('ldhOtR1Login');if(!control){control=btn('Conectar perfil',()=>auth.currentUser&&!auth.currentUser.isAnonymous?signOut(auth).catch(x=>notify(x.message)):showLogin());control.id='ldhOtR1Login';place.append(control);}
  control.textContent=auth.currentUser&&!auth.currentUser.isAnonymous?'Cerrar sesión del perfil':'Conectar perfil';
}
function documentList(row){
  const list=e('div','','ldh-r1-docs');
  const docs=Array.isArray(row.planningV1?.attachments)?row.planningV1.attachments:[];
  if(!docs.length){list.append(e('span','Sin documentación adjunta','ldh-r1-muted'));return list;}
  for(const item of docs){try{const url=new URL(item.url);if(url.protocol!=='https:'||url.username||url.password)continue;const a=e('a','📎 '+(item.name||'Documento'));a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';list.append(a);}catch{}}
  return list;
}
function renderPlanning(){
  const root=$('ldhOtR1PlanningRows');if(!root)return;
  renderProfile();
  const rows=state.ordersReady?state.rows.filter(D.isP0):[];
  $('ldhOtR1P0Count').textContent=String(rows.length);
  root.replaceChildren();
  if(!state.enabled){root.append(e('p',state.status,'ldh-r1-muted'));return;}
  if(!state.ordersReady){root.append(e('p','Consultando órdenes pendientes de planificación…','ldh-r1-muted'));return;}
  if(!rows.length){root.append(e('p','No hay órdenes pendientes de planificación.','ldh-r1-muted'));return;}
  rows.sort((a,b)=>b.createdAtMs-a.createdAtMs);
  for(const row of rows){
    const card=e('article','','ldh-r1-card');card.dataset.otId=row.id;
    const head=e('div','','ldh-r1-row');head.append(e('span','P0','ldh-r1-p0'),e('strong',row.reference),e('span','NO AUTORIZADA PARA FABRICAR','ldh-r1-warning'));
    card.append(head,e('h4',row.identification||row.description||'Sin nombre'),e('div','Alta: '+fmt(row.entryDate)+' · Solicitante: '+(row.planningV1?.requester||'—'),'ldh-r1-muted'),
      e('div','Empresa: '+(row.companyName||'—')+' · Entrega prevista: '+fmt(row.deliveryDate),'ldh-r1-muted'),e('p',row.description||'—'),documentList(row));
    const actions=e('div','','ldh-r1-row');
    const n=D.unreadCount(state.events,row.id,state.actor);
    actions.append(btn('Ver OT / Avisos ('+n+' pendientes)',()=>openDialog(row.id),'primary'));
    if(dir&&canWrite()){actions.append(btn('Editar P0',()=>W()?.openEdit(row.id)),btn('Activar orden',()=>openActivation(row.id),'primary'));}
    card.append(actions);root.append(card);
  }
}
function renderCounters(){
  for(const b of document.querySelectorAll('[data-ldh-r1-messages]')){
    const n=D.unreadCount(state.events,b.dataset.ldhR1Messages,state.actor);
    const label=state.eventsReady?'Avisos · '+n+' pendientes':'Avisos';
    if(b.textContent!==label)b.textContent=label;
  }
}
function ensureDialog(){
  let d=$('ldhOtDialog');if(d)return d;
  d=e('dialog','','ldh-r1-dialog ldh-r1-wide');d.id='ldhOtDialog';
  d.addEventListener('close',()=>{dialogId='';dialogTarget='';messageOp='';messageText='';});
  const header=e('div','','ldh-r1-row');const title=e('h3');title.id='ldhOtDialogTitle';header.append(title,btn('Cerrar',()=>d.close()));
  const meta=e('div');meta.id='ldhOtDialogMeta';
  const docs=e('div');docs.id='ldhOtDialogDocs';
  const events=e('div','','ldh-r1-events');events.id='ldhOtDialogEvents';
  const composer=e('div');composer.id='ldhOtDialogComposer';
  const ta=e('textarea');ta.id='ldhOtMessage';ta.maxLength=4000;ta.rows=3;ta.placeholder=dir?'Instrucción de Dirección para Taller':'Respuesta del Taller a Dirección';
  const send=btn(dir?'Enviar DIRECCIÓN → TALLER':'Enviar TALLER → DIRECCIÓN',async()=>{
    if(!canWrite())return notify('Conecta un perfil autorizado.');
    const value=ta.value.trim();if(!value)return notify('Escribe un aviso.');
    if(messageText!==value||!messageOp){messageOp=random();messageText=value;}
    send.disabled=true;try{await store.message(dialogId,value,side,messageOp);ta.value='';messageOp='';messageText='';}catch(error){alert(error.message);}finally{send.disabled=false;}
  },'primary');
  composer.append(e('p','Los mensajes no cambian la prioridad ni autorizan la fabricación.','ldh-r1-muted'),ta,send);
  d.append(header,meta,docs,e('h4','Avisos e historial de planificación'),events,composer);
  document.body.append(d);return d;
}
function openDialog(id,target=''){
  if(!state.enabled){showLogin();return;}
  const row=rowById(id);if(!row){notify('La orden no está disponible en la nube.');return;}
  dialogId=id;dialogTarget=target;const d=ensureDialog();
  $('ldhOtDialogTitle').textContent=row.reference+' · '+(row.identification||row.description||'Orden de trabajo');
  $('ldhOtDialogMeta').replaceChildren(e('p',D.isP0(row)?'P0 · Pendiente de planificación · NO FABRICAR':'Orden de trabajo · Prioridad '+row.priority,'ldh-r1-warning'),e('p','Alta: '+fmt(row.entryDate)+' · Entrega: '+fmt(row.deliveryDate)+' · '+(row.companyName||'—')),e('p',row.description||'—'));
  if(!D.isP0(row)&&W()?.viewOrder)$('ldhOtDialogMeta').append(btn('Ver ficha completa',()=>{d.close();W().viewOrder(id);}));
  $('ldhOtDialogDocs').replaceChildren(documentList(row));
  $('ldhOtDialogComposer').hidden=!canWrite()||(!D.isP0(row)&&!D.isActive(row));
  $('ldhOtMessage').value='';
  if(!d.open)d.showModal();renderDialogMessages();
}
function renderDialogMessages(){
  const root=$('ldhOtDialogEvents');if(!root)return;
  root.replaceChildren();
  const legacy=rowById(dialogId);
  if(legacy?.operationalNoticeV1){const row=e('article','','ldh-r1-event from-workshop');row.append(e('strong','⚠ TALLER → DIRECCIÓN · Aviso operativo anterior'),e('small',legacy.operationalNoticeUpdatedAtMs?dateTime(legacy.operationalNoticeUpdatedAtMs)+' · Autor no registrado':'Autor y fecha no registrados','ldh-r1-muted'),e('p',legacy.operationalNoticeV1));root.append(row);}
  for(const event of state.events.filter(x=>x.orderId===dialogId)){
    const row=e('article','','ldh-r1-event '+(event.sender==='direction'?'from-direction':'from-workshop'));
    row.id='ldhOtEvent-'+event.id;
    const message=D.isMessage(event);
    const label=event.sender==='direction'?'DIRECCIÓN → TALLER':'TALLER → DIRECCIÓN';
    row.append(e('strong',(message?'✉ ':'↕ ')+label),e('small',event.authorName+' · '+dateTime(event.createdAtMs),'ldh-r1-muted'));
    row.append(e('p',message?event.message:D.alertFromEvent(event).title+' · '+D.alertFromEvent(event).subtitle));
    if(message){
      const seen=Object.keys(event.readBy||{}).length;
      const mine=state.actor?.uid&&event.readBy?.[state.actor.uid];
      row.append(e('small',mine?'Leído por ti · '+dateTime(mine):seen?'Leído por '+seen+' destinatario(s)':'Pendiente de lectura','ldh-r1-muted'));
      if(D.isRecipient(event,state.actor)&&!mine)row.append(btn('Marcar mensaje como leído',async()=>{try{await store.readMessage(event.id);}catch(error){alert(error.message);}}));
    }
    root.append(row);
  }
  if(!root.children.length)root.append(e('p','Todavía no hay avisos en este historial.','ldh-r1-muted'));
  const target=dialogTarget&&$('ldhOtEvent-'+dialogTarget);if(target){target.classList.add('ldh-r1-focus');target.scrollIntoView({block:'nearest'});dialogTarget='';}
}
function openActivation(id){
  if(!dir||!canWrite())return notify('Solo Dirección puede activar la orden.');
  const row=rowById(id);if(!D.isP0(row))return notify('La orden ya no es P0.');
  const d=e('dialog','','ldh-r1-dialog');const f=e('form');
  const date=e('input');date.type='date';date.required=true;date.value=row.deliveryDate||'';
  const p=e('select');const n=state.rows.filter(D.isActive).length+1;
  for(let i=1;i<=n;i++){const o=e('option',String(i));o.value=String(i);p.append(o);}p.value=String(n);
  const submit=e('button','Confirmar activación','ldh-r1-btn primary');submit.type='submit';
  const error=e('p','','ldh-r1-muted'),op=random();
  f.append(e('h3','Activar '+row.reference),e('p','Esta acción autoriza la OT y la incorpora a la cola activa. No se crea una nueva orden.'),e('label','Fecha de entrega'),date,e('label','Prioridad de trabajo'),p,error,submit,btn('Cancelar',()=>d.close()));
  f.addEventListener('submit',async ev=>{ev.preventDefault();if(!confirm('¿Confirmas activar '+row.reference+' con prioridad '+p.value+'?'))return;submit.disabled=true;
    try{const final=await store.change(id,{deliveryDate:date.value,priority:Number(p.value)},{activate:true,expected:row.updatedAtMs,opId:op});await refreshWorkOrders(final);d.close();notify('OT activada y sincronizada.');}catch(err){error.textContent=err.message;}finally{submit.disabled=false;}
  });d.append(f);d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
async function refreshWorkOrders(final){
  try{const snap=await fs.getDocsFromServer(store.col('orders'));state.rows=snap.docs.map(d=>({...d.data(),id:d.id}));state.ordersReady=true;W()?.mergeFromCloud(state.rows);}
  catch(error){if(final)W()?.mergeFromCloud([final]);console.warn('[OT R1] Escritura confirmada; pendiente de refresco',error);}
  emit();
}
function formFields(p0,row={}){
  const date=$('woDeliveryDate'),priority=$('woPriority'),print=$('woSavePrintBtn');
  date.required=!p0;priority.min=p0?'0':'1';priority.readOnly=p0;
  if(p0)priority.value='0';
  if(print)print.hidden=p0;
  $('ldhOtR1Identification').value=row.identification||'';
  $('ldhOtR1Requester').value=row.planningV1?.requester||'';
  $('ldhOtR1Attachments').value=(row.planningV1?.attachments||[]).map(x=>x.name+' | '+x.url).join('\n');
  $('ldhOtR1PlanningFields').hidden=!p0;
  if(p0){$('woModalTitle').textContent=formId?'Editar P0 · No autoriza fabricación':'Nueva OT · P0 · Pendiente de planificación';}
}
function installDirectionForm(w){
  if(w.__ldhOtR1)return;w.__ldhOtR1=true;
  const originalNew=w.openNew,originalEdit=w.openEdit,originalCollect=w.collectForm,originalValidate=w.validate;
  w.openNew=function(...args){const result=originalNew.apply(this,args);formOp=random();formId='';formExpected=undefined;$('woDeliveryDate').value='';formFields(true);return result;};
  w.openEdit=function(id,...args){const row=rowById(id)||this.orders.find(x=>x.id===id);if(!row)return;const result=originalEdit.call(this,id,...args);formId=id;formOp=random();formExpected=row.updatedAtMs;formFields(D.isP0(row),row);return result;};
  w.collectForm=function(){const row=originalCollect.call(this),p0=!formId||D.isP0(rowById(formId)||this.orders.find(o=>o.id===formId));if(p0){row.id=formId||formOp||random();row.status='planning';row.priority=0;row.identification=$('ldhOtR1Identification').value.trim();row.requester=$('ldhOtR1Requester').value.trim();row.attachments=$('ldhOtR1Attachments').value;}return row;};
  w.validate=function(row){if(!D.isP0(row))return originalValidate.call(this,row);try{D.editableFields(row,{},true);D.attachmentLinks(row.attachments);if(!row.requester)throw Error('Indica el solicitante.');return '';}catch(error){return error.message;}};
  w.saveOrder=async function(shouldPrint){
    if(formBusy)return false;
    if(!canWrite()){alert('Inicia sesión con un perfil autorizado de Dirección. No se ha guardado la OT.');return false;}
    const row=this.collectForm(),validation=this.validate(row);
    if(validation){alert(validation);return false;}
    const save=$('woSaveBtn'),print=$('woSavePrintBtn');
    if(shouldPrint&&D.isP0(row)){alert('La P0 no es una orden autorizada para fabricar.');return false;}
    const printWindow=shouldPrint?this.createPrintTarget():null;formBusy=true;if(save)save.disabled=true;if(print)print.disabled=true;
    try{
      const fields={companyId:row.companyId,companyName:row.companyName,quantity:row.quantity,description:row.description,material:row.material,ironType:row.ironType,primer:row.primer,ral:row.ral,deliveryDate:row.deliveryDate,priority:row.priority};
      const final=!formId?await store.create(row,formOp):await store.change(formId,D.isP0(row)?{...fields,identification:row.identification,requester:row.requester,attachments:row.attachments}:fields,{expected:formExpected,opId:formOp});
      this.closeModal();await refreshWorkOrders(final);this.updateSyncStatus('Sincronización: orden guardada',true);if(shouldPrint)this.printOrder(final,printWindow);return true;
    }catch(error){this.discardPrintTarget(printWindow);alert(error.message);return false;}
    finally{formBusy=false;if(save)save.disabled=false;if(print)print.disabled=false;}
  };
  w.changePriority=async function(id,input){
    const row=rowById(id);if(!canWrite()||!D.isActive(row)){alert('Solo Dirección puede cambiar la prioridad de una OT activa. Las P0 requieren activación expresa.');this.render();return false;}
    const p=Number(input.value);if(p===Number(row.priority))return true;
    try{const final=await store.change(id,{priority:p},{expected:row.updatedAtMs,opId:random()});await refreshWorkOrders(final);return true;}
    catch(error){alert(error.message);this.render();return false;}
  };
}
function openDeepLink(){
  if(home||deepLinkHandled||!canRead())return;
  const params=new URLSearchParams(location.search),id=params.get('otR1');
  if(!id)return;
  if(!rowById(id)){deepLinkHandled=true;notify('La orden vinculada ya no está disponible.');return;}
  deepLinkHandled=true;
  if(!dir&&window.LDH_agendaSwitchTabSafe)window.LDH_agendaSwitchTabSafe('orders');else W()?.showPanel('orders');
  openDialog(id,params.get('otR1Message')||'');
}
function newAlerts(){
  if(!state.eventsReady||!state.actor||!profileReady())return [];
  return state.events.filter(x=>D.isRecipient(x,state.actor)).map(x=>{
    const row=D.alertFromEvent(x);
    if(x.target==='direction')row.href=row.href.replace('modulos/agenda_diaria.html','modulos/stock_informativo_compras.html');
    return row;
  });
}
function homeAction(action,id){
  if(!profileReady()){showLogin();return;}
  const ids=id?[id]:visible.filter(x=>action==='delete'||!x.read).map(x=>x.id);
  if(!ids.length)return;
  if(action==='delete'&&!id&&!confirm('¿Limpiar todas las alertas de tu perfil? No se borrarán órdenes, mensajes ni historial.'))return;
  store.manageAlerts(ids,action).catch(error=>alert(error.message));
}
window.LDHOtR1={version:D.VERSION,profileReady,newAlerts,filterAlerts:rows=>state.enabled&&!state.receiptsReady?[]:D.visibleAlerts(rows,state.receipts),setVisibleRows:rows=>{visible=rows;},homeAction,openDialog,renderCounters,
  hasEvent:id=>state.eventsReady&&state.events.some(x=>x.id===id&&D.isRecipient(x,state.actor)),
  dismissDateAlerts:async ids=>{if(!state.enabled)return false;if(!profileReady())throw Error('El perfil aún no está sincronizado.');await store.manageAlerts(ids,'delete');return true;},
  markHomeRead:async id=>{if(profileReady())await store.manageAlerts([id],'read');}};
document.addEventListener('click',event=>{
  const message=event.target.closest('[data-ldh-r1-messages]');
  if(message){event.preventDefault();openDialog(message.dataset.ldhR1Messages);return;}
  const a=event.target.closest('[data-ldh-r1-alert-action]');
  if(a){event.preventDefault();homeAction(a.dataset.ldhR1AlertAction,a.dataset.ldhR1AlertId||'');return;}
  const link=event.target.closest('[data-ldh-r1-alert-open]');
  if(link&&profileReady()&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&event.button===0){event.preventDefault();const url=link.href;store.manageAlerts([link.dataset.ldhR1AlertOpen],'read').then(()=>location.href=url).catch(error=>alert('No se pudo marcar la alerta: '+error.message));}
});
if(!home){
  const w=W();
  if(w){const render=w.render;w.render=function(...args){const result=render.apply(this,args);queueMicrotask(()=>{renderPlanning();renderCounters();});return result;};
    if(dir)installDirectionForm(w);
  }
}
onAuthStateChanged(auth,begin);
emit();
