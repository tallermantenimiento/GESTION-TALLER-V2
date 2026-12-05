(function () {
  'use strict';
  const DB = 'ldh_compra_conjunta_v1';
  const STORE = 'pendientes';
  const REGISTERED = 'registrada:';
  const plans = new Map();

  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('El almacenamiento alternativo está bloqueado por otra pestaña.'));
    });
  }

  async function access(mode, run) {
    const db = await open();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const request = run(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error || request.error || new Error('No se pudo guardar la compra.'));
      });
    } finally { db.close(); }
  }

  async function rememberPlan(plan) {
    await access('readwrite', store => store.put({registeredPlan:plan}, REGISTERED+plan.groupId));
    plans.set(plan.groupId,plan);
  }

  async function loadPlans() {
    const range=IDBKeyRange.bound(REGISTERED,REGISTERED+'\uffff');
    const entries=await access('readonly', store => store.getAll(range));
    for (const {registeredPlan:plan} of entries) if(plan?.groupId)plans.set(plan.groupId,plan);
  }

  function buildRecords(plan) {
    if(!plan?.masterOrderId||!plan.groupId||!plan.masterReference||!Array.isArray(plan.parts)||plan.parts.length<2||
       !Array.isArray(plan.materials)||!plan.materials.length) throw Error('El plan guardado está incompleto.');
    const records=plan.parts.map((part,index)=>{
      if(!part.reference.startsWith(plan.masterReference+'-')||!part.partId||
        !part.concept||!Number.isInteger(part.quantity)||part.quantity<1)throw Error('Hay una partida sin referencia, concepto o cantidad válida.');
      const ref=part.reference, label=part.partDescription||part.concept;
      const lines=plan.materials.flatMap(material=>{
        const total=Number(material.perPart?.[part.partId]||0);
        if(!Number.isFinite(total)||total<0)throw Error('El plan tiene una cantidad de material inválida.');
        if(!total)return [];
        const bar=material.kind!=='unit'&&!material.pletina;
        const unit=bar?'barra':material.pletina?'mm':'ud',qty=bar?total/6000:total;
        return [{mat:material.name,name:material.name,material:material.name,unit,unidad:unit,
          qty_pedida:qty,pedida:qty,qty_recibida:0,recibida:0,aplicado_qty:0,ok:false,toBuy:false,
          ...(material.linked?{linked_matId:material.linked,stockMatId:material.linked}:{}),
          ...(unit!=='ud'?{total_mm:total,mm:total}:{}),
          shared_v10:true,shared_v10_group:plan.groupId,
          ...(bar?{shared_v10_mm:total,shared_v11_pending:true,compra_conjunta_recepcion_exclusiva_v11:true}:{})}];
      });
      return {ref,lines,meta:{
        ref,referencia:ref,technical_ref:ref,display_ref:ref,identification:label,workIdentification:label,
        concepto:part.concept,empresa:plan.company,company:plan.company,
        agenda_order_id:plan.masterOrderId,composite_version:8,composite_shared_v8:true,
        composite_group_id:plan.groupId,composite_master_order_id:plan.masterOrderId,
        composite_master_reference:plan.masterReference,composite_master_identification:plan.masterIdentification||'',
        composite_master_concept:plan.masterConcept||'',composite_part_id:part.partId,composite_part_reference:ref,
        composite_part_index:index+1,composite_part_count:plan.parts.length,composite_part_quantity:part.quantity,
        unidades:part.quantity,cantidad:part.quantity,tipo_hierro:part.ironType||'',ral:part.ral||'',
        fecha:Date.now(),estado:'pendiente',fase:'preparacion'
      }};
    });
    if(new Set(records.map(record=>record.ref)).size!==records.length||
       new Set(plan.parts.map(part=>part.partId)).size!==records.length)throw Error('El conjunto contiene partidas duplicadas.');
    return records;
  }

  function hasActivity(meta, lines) {
    return meta.deleted_from_preparation||meta.closed_from_preparation||meta.en_fabricacion||
      meta.en_almacen||meta.entregado||/fabric|pintur|almac|entreg/i.test(meta.fase||meta.estado||'')||
      lines.some(line=>[line.qty_recibida,line.recibida,line.aplicado_qty,line.stock_consumed_qty].some(value=>Number(value)>0));
  }

  function mergeRecords(current, records, local={}) {
    const changes={};
    for (const {ref,meta,lines} of records) {
      const mk='prep_meta_'+ref, lk='prep_recepcion_'+ref;
      const before=JSON.parse(current[mk]??'{}')||{}, previous=JSON.parse(current[lk]??'[]');
      if(!Array.isArray(previous))throw Error('La ficha '+ref+' requiere revisión.');
      const group=before.composite_group_id||before.compositeGroupId;
      if((group&&group!==meta.composite_group_id)||(!group&&(before.concepto||before.empresa||before.agenda_order_id||previous.length))) {
        throw Error('La ficha '+ref+' ya pertenece a otro trabajo. Se ha conservado.');
      }
      if(hasActivity(JSON.parse(local[mk]??'{}')||{},JSON.parse(local[lk]??'[]')||[])&&
        (local[mk]!==current[mk]||local[lk]!==current[lk]))throw Error('La ficha '+ref+' tiene avances locales pendientes de confirmar. Se ha conservado.');
      const advanced=hasActivity(before,previous);
      if(advanced) {
        if(group&&before.concepto&&current[lk]!=null)continue;
        throw Error('La ficha '+ref+' tiene actividad anterior y requiere revisión.');
      }
      if(!before.concepto||!group||!previous.length){
        changes[mk]=JSON.stringify({...before,...meta,fecha:before.fecha||meta.fecha});
      }
      if(!previous.length)changes[lk]=JSON.stringify(lines);
    }
    return changes;
  }

  function get(group) {
    return access('readonly', store => store.get(group));
  }

  function save(draft) {
    return access('readwrite', store => store.put(draft, draft.plan.groupId));
  }

  async function remove(group, token) {
    const db = await open();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        const store = tx.objectStore(STORE);
        const request = store.get(group);
        request.onsuccess = () => { if (request.result?.token === token) store.delete(group); };
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
      });
    } finally { db.close(); }
  }

  function renderPending(draft, host) {
    const {plan} = draft;
    const make = (tag, value, parent) => {
      const node = document.createElement(tag);
      node.textContent = value;
      parent.append(node);
      return node;
    };
    make('h2', plan.masterReference + ' · Compra conjunta guardada', host);
    make('p', `${plan.parts.length} partidas guardadas en este navegador. Las fichas operativas están pendientes de registrar en Preparación.`, host);
    const table = make('table', '', host);
    table.style.width = '100%';
    const head = make('tr', '', table.createTHead());
    for (const label of ['Material', 'Acabado', 'Total lineal', 'Cantidad para compra']) make('th', label, head);
    const body = table.createTBody();
    const fmt = number => Number(number || 0).toLocaleString('es-ES', {maximumFractionDigits: 3});
    const rows = plan.materials.map(m => [
      m.name, m.ironType || '—', m.kind === 'unit' ? '—' : fmt(m.mm) + ' mm',
      m.pletina ? fmt(m.mm) + ' mm' : m.kind === 'unit' ? fmt(m.qty) + ' ud' :
        fmt(m.bars) + (m.estimated ? ' barras mín. teóricas' : ' barras')
    ]);
    for (const row of rows) {
      const tr = make('tr', '', body);
      for (const cell of row) make('td', cell, tr);
    }
    const status = make('p', '', host);
    status.setAttribute('role','status');
    const copy = make('button', 'Copiar materiales', host);
    copy.type = 'button';
    copy.onclick = async () => {
      const text = [plan.masterReference + ' · Compra conjunta', ...rows.map(row => row.join(' · '))].join('\n');
      try { await navigator.clipboard.writeText(text); status.textContent = 'Lista de materiales copiada.'; }
      catch (_) { window.prompt('Copia la lista de materiales', text); }
    };
    const retry = make('button', 'Registrar fichas en Preparación', host);
    retry.type = 'button';
    retry.onclick = async () => {
      retry.disabled = true;
      try {
        const current = await get(plan.groupId);
        if (current&&current.token!==draft.token)throw Error('El conjunto se ha actualizado en otra pestaña. Recarga para ver la versión actual.');
        if(typeof window.__ldhPrepRecoverComposite!=='function')throw Error('Preparación está iniciándose. Espera a que se conecte y vuelve a pulsar.');
        await rememberPlan(plan);
        await window.__ldhPrepRecoverComposite(buildRecords(plan));
        if(current)try { await remove(plan.groupId, draft.token); } catch (_) {}
        location.replace('preparacion_pedidos.html?ldhCompositeV8=1&v=20261205-5&groupId=' + encodeURIComponent(plan.groupId));
      } catch (error) {
        retry.disabled = false;
        status.textContent = error.name === 'QuotaExceededError'
          ? 'El navegador ha agotado también el espacio de la sesión. La compra conjunta sigue guardada.'
          : error.message;
      }
    };
  }

  async function showPending() {
    const params=new URLSearchParams(location.search);
    const group=params.get('ldhCompraPendiente'), reference=params.get('ldhCompraReferencia');
    if ((!group&&!reference) || !/\/preparacion_pedidos\.html$/i.test(location.pathname)) return;
    const host = document.createElement('section');
    host.style.cssText = 'background:#172438;color:#eef8ff;border:1px solid #58b4c7;border-radius:12px;padding:18px;margin:12px;font:inherit;';
    document.body.prepend(host);
    try {
      let draft = group ? await get(group) : (await access('readonly', store=>store.getAll()))
        .filter(row=>row.token&&row.plan?.masterReference===reference)
        .sort((a,b)=>String(b.plan.createdAt).localeCompare(String(a.plan.createdAt)))[0];
      if(!draft){
        await ready;
        const available=[...plans.values()];
        for(const storage of [localStorage,sessionStorage])for(let i=0;i<storage.length;i++){
          const key=storage.key(i);if(!key?.startsWith('LDH_COMP_BATCH_V1_'))continue;
          try{const item=JSON.parse(storage.getItem(key));if(item?.masterReference)available.push(item);}catch(_){}
        }
        const plan=available.filter(item=>group?item.groupId===group:item.masterReference===reference)
          .sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)))[0];
        if(plan)draft={plan};
      }
      if (!draft) throw new Error('No se ha encontrado esa compra pendiente en este navegador.');
      renderPending(draft, host);
    } catch (error) {
      host.textContent = error.message || 'No se pudo abrir la compra pendiente.';
    }
  }
  const ready=/\/preparacion_pedidos\.html$/i.test(location.pathname)?loadPlans().catch(()=>{}):Promise.resolve();
  window.LDHCompraPendiente = {get, save, remove, ready, mergeRecords, registeredPlan:group=>plans.get(group)};
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showPending, {once:true});
  else void showPending();
})();
