(function () {
  'use strict';
  const DB = 'ldh_compra_conjunta_v1';
  const STORE = 'pendientes';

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

  function snapshot(writes) {
    return writes.map(([key]) => [key, localStorage.getItem(key), sessionStorage.getItem(key)]);
  }

  function register(writes, before) {
    if (JSON.stringify(snapshot(writes)) !== JSON.stringify(before)) {
      throw new Error('Las fichas han cambiado desde Cálculo. Vuelve a enviar el conjunto desde Agenda para revisar los datos actuales.');
    }
    const written = [];
    try {
      for (let i = 0; i < writes.length; i++) {
        localStorage.setItem(...writes[i]);
        written.push(before[i]);
      }
    } catch (error) {
      for (const [k] of written) localStorage.removeItem(k);
      for (const [k,v] of written) if (v !== null) localStorage.setItem(k,v);
      throw error;
    }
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
        if (current?.token !== draft.token) throw new Error('El conjunto se ha actualizado en otra pestaña. Recarga para ver la versión actual.');
        register(current.writes, current.before);
        try { await remove(plan.groupId, draft.token); } catch (_) {}
        location.replace('preparacion_pedidos.html?ldhCompositeV8=1&groupId=' + encodeURIComponent(plan.groupId));
      } catch (error) {
        retry.disabled = false;
        status.textContent = error.name === 'QuotaExceededError'
          ? 'El navegador sigue sin espacio para registrar las fichas. La compra conjunta permanece guardada y puedes copiar sus materiales.'
          : error.message;
      }
    };
  }

  async function showPending() {
    const group = new URLSearchParams(location.search).get('ldhCompraPendiente');
    if (!group || !/\/preparacion_pedidos\.html$/i.test(location.pathname)) return;
    const host = document.createElement('section');
    host.style.cssText = 'background:#172438;color:#eef8ff;border:1px solid #58b4c7;border-radius:12px;padding:18px;margin:12px;font:inherit;';
    document.body.prepend(host);
    try {
      const draft = await get(group);
      if (!draft) throw new Error('No se ha encontrado esa compra pendiente en este navegador.');
      renderPending(draft, host);
    } catch (error) {
      host.textContent = error.message || 'No se pudo abrir la compra pendiente.';
    }
  }
  window.LDHCompraPendiente = {get, save, snapshot, register, remove};
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showPending, {once:true});
  else void showPending();
})();
