(function(){
  // Scoped Direction screens must never initialize the global UI or its navigation loader.
  if (/\/(?:stock_informativo_compras(?:_core)?|enlace_ot_ai)\.html$/i.test(location.pathname)) return;
  const source = document.currentScript?.src;
  if (!source || window.__ldhModuleNavigationLoading) return;
  const navigation = new URL('ldh-navigation.js', source);
  if (!location.pathname.startsWith(new URL('modulos/', navigation).pathname)) return;
  window.__ldhModuleNavigationLoading = true;
  const script = document.createElement('script');
  script.src = navigation.href;
  document.head.appendChild(script);
})();

(function(){
  // Scoped Direction screens must never initialize the global UI or its navigation loader.
  if (/\/(?:stock_informativo_compras(?:_core)?|enlace_ot_ai)\.html$/i.test(location.pathname)) return;
  'use strict';
  if(window.__LDH_AI_GLOBAL_R6_20261007__) return;
  window.__LDH_AI_GLOBAL_R6_20261007__=true;

  const GLOBAL_VERSION='IA-GLOBAL-R71-INTENCION-GLOBAL-CALCULO';
  const HISTORY_KEY='ldh_ai_global_history_v1';
  const MODULES=[{"id":"menu","label":"Menú principal","path":"index.html","aliases":["menu","menú","inicio","principal","menu principal","menú principal"]},{"id":"calculo","label":"Cálculo","path":"modulos/calculo.html","aliases":["calculo","cálculo","calcular"]},{"id":"pedido_material","label":"Pedido material","path":"modulos/pedido_material.html","aliases":["pedido material","pedido de material"]},{"id":"preparacion","label":"Preparación de pedidos","path":"modulos/preparacion_pedidos.html","aliases":["preparacion","preparación","preparacion de pedidos","preparación de pedidos"]},{"id":"agenda","label":"Agenda diaria","path":"modulos/agenda_diaria.html","aliases":["agenda","agenda diaria","ordenes de trabajo","órdenes de trabajo","ot agenda"]},{"id":"fabricacion","label":"Fabricación","path":"modulos/fabricacion.html","aliases":["fabricacion","fabricación","fabrica","fábrica"]},{"id":"ferreteria","label":"Ferretería","path":"modulos/ferreteria.html","aliases":["ferreteria","ferretería"]},{"id":"tableros","label":"Tableros","path":"modulos/tableros.html","aliases":["tableros","tablero"]},{"id":"almacen","label":"Almacén","path":"modulos/almacen.html","aliases":["almacen","almacén"]},{"id":"ubicaciones","label":"Ubicaciones / Empresas","path":"modulos/ubicaciones_empresas.html","aliases":["ubicaciones","empresas","ubicaciones empresas","ubicaciones / empresas"]},{"id":"stock","label":"Stock","path":"modulos/stock.html","aliases":["stock","existencias"]},{"id":"pintura","label":"Cálculo de pintura","path":"modulos/calculo_pintura.html","aliases":["pintura","calculo pintura","cálculo pintura","calculo de pintura","cálculo de pintura"]},{"id":"herramientas","label":"Gestión herramientas","path":"modulos/gestion_herramientas.html","aliases":["herramientas","gestion herramientas","gestión herramientas","maquinaria"]},{"id":"nesting","label":"Nesting de Chapas","path":"modulos/nesting_chapas.html","aliases":["nesting","nesting de chapas","optimizador de chapas","corte de chapas","despiece de chapas"]},{"id":"configuracion","label":"Configuración","path":"modulos/configuracion.html","aliases":["configuracion","configuración","configurar","conceptos","configuracion de conceptos","configuración de conceptos"]},{"id":"terminal_corte","label":"Terminal Corte de Hierro","path":"modulos/terminal_corte_hierro.html","aliases":["terminal corte","terminal de corte","corte hierro"]},{"id":"terminal_ferreteria","label":"Terminal Ferretería","path":"modulos/terminal_ferreteria.html","aliases":["terminal ferreteria","ferretería terminal"]},{"id":"terminal_cabina","label":"Terminal Cabina de Pintura","path":"modulos/terminal_cabina_pintura.html","aliases":["cabina pintura","terminal cabina"]},{"id":"stock_informativo","label":"Stock Informativo Compras","path":"modulos/stock_informativo_compras.html","aliases":["stock informativo","informativo compras"]}];
  const APPROVED_LOGO="data:image/png;base64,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";
  const GLOBAL_CSS="\n:root{--ldh-ai-global-w:340px;--ldh-ai-global-gap:14px;--ldh-ai-global-edge:10px}\n.ldh-ai-dock{\n  top:10px!important;height:calc(100vh - 20px)!important;min-height:600px!important;\n  display:flex!important;flex-direction:column!important;overflow:hidden!important;color:#eef7ff!important;\n  background:linear-gradient(180deg,#061427 0%,#07182d 58%,#041226 100%)!important;\n  border:2px solid rgba(14,165,233,.82)!important;border-radius:22px!important;\n  box-shadow:0 20px 58px rgba(15,23,42,.23),0 0 0 5px rgba(14,165,233,.06)!important;\n  z-index:2147482000!important;box-sizing:border-box!important;font-family:Inter,Segoe UI,system-ui,-apple-system,Roboto,Arial,sans-serif!important;\n}\n.ldh-ai-dock *{box-sizing:border-box}\n.ldh-ai-dock button{padding:0!important;margin:0!important;min-width:0!important;min-height:0!important;line-height:normal!important;text-transform:none!important;letter-spacing:normal!important;transform:none!important;font-family:inherit!important;appearance:none!important;-webkit-appearance:none!important}\n.ldh-ai-head{\n  position:relative!important;height:74px!important;min-height:74px!important;padding:0 10px 0 8px!important;\n  display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;overflow:hidden!important;\n  background:#031321!important;border-bottom:none!important;flex:0 0 auto!important;\n}\n.ldh-ai-head::before{display:none!important;content:none!important}\n.ldh-ai-approved-head{\n  position:relative!important;z-index:2!important;display:block!important;width:164px!important;height:71px!important;\n  object-fit:contain!important;object-position:left center!important;flex:0 0 164px!important;transform:none!important;\n}\n.ldh-ai-expand-btn{\n  position:relative!important;padding:0!important;margin:0!important;line-height:1!important;z-index:2!important;width:32px!important;height:32px!important;flex:0 0 32px!important;\n  display:grid!important;place-items:center!important;border:1px solid rgba(34,211,238,.35)!important;border-radius:9px!important;\n  background:rgba(14,165,233,.075)!important;color:#48d9ff!important;font-size:15px!important;font-weight:900!important;cursor:pointer!important;\n}\n.ldh-ai-scroll{flex:1 1 auto!important;min-height:0!important;overflow:auto!important;padding:10px!important;scrollbar-width:thin;scrollbar-color:#1e749a #061224}\n.ldh-ai-welcome,.ldh-ai-suggestions{border:1px solid rgba(56,189,248,.26)!important;border-radius:14px!important;background:linear-gradient(180deg,rgba(10,34,60,.72),rgba(4,18,35,.82))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important}\n.ldh-ai-welcome{padding:11px 12px!important;margin-bottom:9px!important}.ldh-ai-welcome b{display:block!important;font-size:14px!important;margin-bottom:5px!important;color:#f6fbff!important}.ldh-ai-welcome p{margin:0!important;color:#b6cce3!important;font-size:11px!important;line-height:1.4!important}\n.ldh-ai-suggestions{padding:10px!important;margin-bottom:10px!important}.ldh-ai-suggestions h4{margin:0 0 8px!important;font-size:12px!important;color:#f6fbff!important}.ldh-ai-quick{display:grid!important;gap:7px!important}\n.ldh-ai-quick button{min-height:36px!important;display:grid!important;grid-template-columns:24px 1fr 14px!important;align-items:center!important;gap:8px!important;width:100%!important;border:1px solid rgba(56,189,248,.28)!important;border-radius:9px!important;padding:6px 8px!important;background:linear-gradient(180deg,rgba(8,31,56,.84),rgba(5,22,42,.90))!important;color:#eaf6ff!important;text-align:left!important;font-weight:800!important;font-size:10.5px!important;cursor:pointer!important}\n.ldh-ai-quick button:hover{border-color:#20c9f4!important;background:rgba(14,165,233,.14)!important}.ldh-ai-quick .qico{font-size:15px!important;text-align:center!important}.ldh-ai-quick .arr{color:#3bdcff!important;font-size:17px!important;text-align:right!important}\n.ldh-ai-chat{display:flex!important;flex-direction:column!important;gap:8px!important;padding:1px 0 8px!important}.ldh-ai-msg-row{display:flex!important;gap:8px!important;align-items:flex-end!important}.ldh-ai-msg-row.user{justify-content:flex-end!important}.ldh-ai-mini-avatar{width:23px!important;height:23px!important;flex:0 0 23px!important;border-radius:50%!important;display:grid!important;place-items:center!important;border:1px solid rgba(56,189,248,.45)!important;background:#082747!important;font-size:11px!important}.ldh-ai-msg-wrap{max-width:86%!important}.ldh-ai-meta{font-size:8.5px!important;color:#8fa7bf!important;margin:0 0 3px 2px!important}.ldh-ai-msg-row.user .ldh-ai-meta{text-align:right!important;margin-right:2px!important}.ldh-ai-bubble{padding:9px 10px!important;border-radius:11px!important;background:#0b2b50!important;border:1px solid rgba(56,189,248,.12)!important;font-size:11.5px!important;line-height:1.48!important;color:#dfeeff!important;white-space:normal!important;overflow-wrap:anywhere!important}.ldh-ai-msg-row.user .ldh-ai-bubble{background:linear-gradient(135deg,#0c4fc8,#0a3b97)!important;border-color:rgba(96,165,250,.30)!important;color:#fff!important;white-space:pre-wrap!important}.ldh-ai-bubble.error{background:#3a190f!important;border-color:rgba(248,113,113,.50)!important;color:#fecaca!important}.ldh-ai-bubble.system{background:#102237!important;border-color:rgba(96,165,250,.24)!important;color:#c8d9ed!important}\n.ldh-ai-bubble h4{margin:8px 0 6px!important;font-size:11.5px!important;line-height:1.25!important;color:#f8fbff!important}.ldh-ai-bubble h4:first-child{margin-top:0!important}.ldh-ai-bubble p{margin:0 0 7px!important}.ldh-ai-bubble p:last-child{margin-bottom:0!important}.ldh-ai-bubble ul,.ldh-ai-bubble ol{margin:5px 0 8px 17px!important;padding:0!important}.ldh-ai-bubble li{margin:0 0 4px!important;line-height:1.42!important}.ldh-ai-formula{margin:4px 0 6px!important;padding:6px 8px!important;border:1px solid rgba(56,189,248,.18)!important;border-radius:8px!important;background:rgba(14,165,233,.08)!important;color:#eaf7ff!important;font-weight:850!important;line-height:1.35!important;overflow-wrap:anywhere!important}.ldh-ai-bubble code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;font-size:.95em!important;color:#d9f4ff!important;background:rgba(2,6,23,.42)!important;padding:1px 4px!important;border-radius:4px!important}.ldh-ai-bubble p{margin:0 0 7px!important}.ldh-ai-bubble p:last-child{margin-bottom:0!important}.ldh-ai-bubble strong{color:#fff!important;font-weight:950!important}.ldh-ai-bubble ul,.ldh-ai-bubble ol{margin:5px 0 7px 18px!important;padding:0!important}.ldh-ai-bubble li{margin:3px 0!important;padding-left:1px!important}.ldh-ai-bubble code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;font-size:10.5px!important;background:rgba(2,6,23,.55)!important;border:1px solid rgba(148,163,184,.18)!important;border-radius:5px!important;padding:1px 4px!important;color:#d8f3ff!important}.ldh-ai-table-wrap{width:100%!important;overflow-x:auto!important;margin:6px 0 8px!important;border:1px solid rgba(56,189,248,.18)!important;border-radius:8px!important}.ldh-ai-bubble table{width:100%!important;min-width:270px!important;border-collapse:collapse!important;font-size:10px!important;line-height:1.35!important;background:rgba(2,6,23,.28)!important}.ldh-ai-bubble th,.ldh-ai-bubble td{padding:5px 6px!important;border-bottom:1px solid rgba(148,163,184,.14)!important;border-right:1px solid rgba(148,163,184,.10)!important;vertical-align:top!important;text-align:left!important}.ldh-ai-bubble th{background:rgba(14,165,233,.10)!important;color:#dff6ff!important;font-weight:950!important}.ldh-ai-bubble tr:last-child td{border-bottom:0!important}.ldh-ai-bubble th:last-child,.ldh-ai-bubble td:last-child{border-right:0!important}.ldh-ai-bubble th,.ldh-ai-bubble td{overflow-wrap:normal!important;word-break:normal!important;hyphens:none!important;white-space:normal!important}.ldh-ai-bubble table.ldh-ai-cols-3{min-width:460px!important;table-layout:auto!important}.ldh-ai-bubble table.ldh-ai-cols-3 th:nth-child(1),.ldh-ai-bubble table.ldh-ai-cols-3 td:nth-child(1){min-width:96px!important;width:22%!important}.ldh-ai-bubble table.ldh-ai-cols-3 th:nth-child(2),.ldh-ai-bubble table.ldh-ai-cols-3 td:nth-child(2){min-width:190px!important;width:43%!important}.ldh-ai-bubble table.ldh-ai-cols-3 th:nth-child(3),.ldh-ai-bubble table.ldh-ai-cols-3 td:nth-child(3){min-width:155px!important;width:35%!important}.ldh-ai-bubble table.ldh-ai-cols-4{min-width:540px!important;table-layout:auto!important}.ldh-ai-bubble table.ldh-ai-cols-2{min-width:0!important;table-layout:fixed!important}.ldh-ai-bubble table.ldh-ai-cols-2 th:first-child,.ldh-ai-bubble table.ldh-ai-cols-2 td:first-child{width:44%!important}.ldh-ai-bubble table.ldh-ai-cols-2 th:last-child,.ldh-ai-bubble table.ldh-ai-cols-2 td:last-child{width:56%!important}.ldh-ai-bubble table.ldh-ai-cols-2 th,.ldh-ai-bubble table.ldh-ai-cols-2 td{padding:7px 8px!important;font-size:10.5px!important}.ldh-ai-bubble table.ldh-ai-cols-2 td:last-child{font-weight:850!important;color:#eef8ff!important}\n.ldh-ai-composer{flex:0 0 auto!important;padding:9px!important;border-top:1px solid rgba(56,189,248,.20)!important;background:linear-gradient(180deg,rgba(4,18,34,.92),#041124)!important}.ldh-ai-inputbar{display:grid!important;grid-template-columns:28px 1fr 38px!important;align-items:end!important;border:1px solid rgba(56,189,248,.32)!important;border-radius:11px!important;background:#071a31!important;overflow:hidden!important}.ldh-ai-attach{align-self:stretch!important;display:grid!important;place-items:center!important;width:28px!important;min-width:28px!important;height:38px!important;padding:0!important;margin:0!important;line-height:1!important;border:0!important;border-right:1px solid rgba(56,189,248,.12)!important;background:transparent!important;color:#b9d3e9!important;font-size:18px!important;cursor:pointer!important}#ldhFutureAiInput{border:0!important;outline:0!important;resize:none!important;min-height:38px!important;max-height:88px!important;padding:9px 8px!important;background:transparent!important;color:#eff8ff!important;font:10.5px/1.4 Inter,Segoe UI,Arial,sans-serif!important}#ldhFutureAiInput::placeholder{color:#7f9ab4!important}.ldh-ai-send{width:32px!important;min-width:32px!important;max-width:32px!important;height:32px!important;min-height:32px!important;max-height:32px!important;margin:3px!important;padding:0!important;display:grid!important;place-items:center!important;align-self:center!important;line-height:1!important;border:0!important;border-radius:8px!important;background:linear-gradient(135deg,#16d8ff,#0d9fea)!important;color:#032037!important;font-size:16px!important;font-weight:950!important;cursor:pointer!important;box-shadow:0 0 12px rgba(14,165,233,.26)!important}.ldh-ai-send:hover{filter:brightness(1.08)!important}.ldh-ai-send:disabled,.ldh-ai-quick button:disabled{opacity:.48!important;cursor:wait!important}\n.ldh-ai-walkie-row{display:flex!important;align-items:center!important;gap:7px!important;margin-top:7px!important;flex-wrap:nowrap!important}.ldh-ai-walkie{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;flex:0 0 auto!important;align-self:center!important;min-width:128px!important;height:30px!important;min-height:30px!important;padding:0 12px!important;border:0!important;border-radius:9px!important;font-weight:900!important;cursor:pointer!important;color:#fff!important;background:#0369a1!important;touch-action:none!important;user-select:none!important;-webkit-user-select:none!important;font-size:10.5px!important;line-height:1.1!important;white-space:nowrap!important;text-align:center!important}.ldh-ai-walkie.recording{background:#b91c1c!important;animation:ldhAiWalkiePulse 1s infinite!important}.ldh-ai-walkie-note{display:block!important;flex:1 1 auto!important;min-width:0!important;color:#7893ad!important;font-size:8.5px!important;line-height:1.2!important}.ldh-ai-clear-row{display:flex!important;justify-content:flex-end!important;margin-top:7px!important}.ldh-ai-clear{border:1px solid rgba(148,163,184,.28)!important;border-radius:8px!important;padding:6px 9px!important;background:#102237!important;color:#c8d9ed!important;font-size:9px!important;font-weight:850!important;cursor:pointer!important}.ldh-ai-clear:hover{border-color:#38bdf8!important;color:#fff!important}.ldh-ai-clear:disabled{opacity:.45!important;cursor:not-allowed!important}@keyframes ldhAiWalkiePulse{50%{opacity:.6}}\n.ldh-ai-future-note{text-align:center!important;color:#6f8ca6!important;font-size:8px!important;margin-top:5px!important;letter-spacing:.02em!important}.ldh-ai-future-note.ok{color:#69e7a5!important}.ldh-ai-future-note.bad{color:#fca5a5!important}.ldh-ai-future-note.busy{color:#7dd3fc!important}\nbody.ldh-ai-global-module{padding-right:calc(var(--ldh-ai-global-w) + var(--ldh-ai-global-gap) + var(--ldh-ai-global-edge))!important}\nbody.ldh-ai-global-module #ldhFutureAiDock{position:fixed!important;right:var(--ldh-ai-global-edge)!important;top:10px!important;width:var(--ldh-ai-global-w)!important;height:calc(100vh - 20px)!important}\nbody.ldh-ai-global-menu #ldhFutureAiDock{position:sticky!important;width:auto!important;right:auto!important}\nbody.ldh-ai-global-expanded{--ldh-ai-global-w:520px}\nbody.ldh-ai-global-expanded #ldhFutureAiDock{width:var(--ldh-ai-global-w)!important}\n@media(max-width:1640px){:root{--ldh-ai-global-w:326px;--ldh-ai-global-gap:12px;--ldh-ai-global-edge:10px}}\n@media(max-width:1440px){:root{--ldh-ai-global-w:310px;--ldh-ai-global-gap:10px;--ldh-ai-global-edge:8px}}\n@media(max-width:1180px){body.ldh-ai-global-module{padding-right:0!important}#ldhFutureAiDock{display:none!important}}\n@media print{body.ldh-ai-global-module{padding-right:0!important}#ldhFutureAiDock{display:none!important}}\n";
  const normGlobal=v=>String(v==null?'':v).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9._xø-]+/g,' ').replace(/\s+/g,' ').trim();
  function appRootUrl(){
    const u=new URL(location.href); const p=u.pathname.toLowerCase();
    if(p.includes('/modulos/')) return new URL('../',u);
    return new URL('./',u);
  }
  function currentModule(){
    const forced=document.querySelector('meta[name="ldh-ai-module"]')?.getAttribute('content');
    if(forced){const f=MODULES.find(m=>m.id===forced);if(f)return f;}
    const path=decodeURIComponent(location.pathname).toLowerCase();
    for(const m of MODULES){
      const tail=m.path.toLowerCase();
      if(m.id==='menu' && (/\/index\.html$/.test(path)||/\/$/.test(path))) return m;
      if(m.id!=='menu' && path.endsWith('/'+tail)) return m;
      if(m.id!=='menu' && path.endsWith(tail)) return m;
    }
    return {id:'desconocido',label:(document.title||'Módulo de Gestión Taller'),path:'',aliases:[]};
  }
  function moduleUrl(id){const m=MODULES.find(x=>x.id===id);return m?new URL(m.path,appRootUrl()).href:'';}
  function saveHistory(rows){try{localStorage.setItem(HISTORY_KEY,JSON.stringify(Array.isArray(rows)?rows.slice(-60):[]));}catch(_){}}
  function loadHistory(){try{const x=JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');return Array.isArray(x)?x.slice(-60):[];}catch(_){return [];}}
  function cleanVisibleText(el,max=5000){
    if(!el)return''; const c=el.cloneNode(true); c.querySelectorAll?.('#ldhFutureAiDock,script,style,noscript').forEach?.(n=>n.remove());
    return String(c.innerText||c.textContent||'').replace(/\s+/g,' ').trim().slice(0,max);
  }
  function isVisible(el){if(!el)return false;const s=getComputedStyle(el);if(s.display==='none'||s.visibility==='hidden')return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0;}
  // R21: la instantánea de pantalla representa SOLO el módulo operativo.
  // El propio panel del Asistente IA queda fuera para que sus botones, títulos,
  // enlaces y etiquetas no aparezcan como si fueran acciones del módulo actual.
  function isModuleVisible(el){
    return isVisible(el)&&!el.closest?.('#ldhFutureAiDock');
  }
  // R27: al leer un control visible ignoramos badges auxiliares de alertas/notificaciones.
  // Ejemplo Agenda: "Trabajos pendientes 12" + badge rojo de alertas "0" no debe
  // convertirse en "Trabajos pendientes 120". Los contadores funcionales normales
  // (p. ej. .ordersCount) se conservan; solo se eliminan indicadores auxiliares.
  function visibleControlText(el){
    if(!el)return '';
    if(el.matches?.('input[type="button"],input[type="submit"]')){
      return String(el.value||el.getAttribute('aria-label')||el.title||'').replace(/\s+/g,' ').trim();
    }
    const clone=el.cloneNode(true);
    clone.querySelectorAll?.([
      '.wo-alert-count',
      '.alert-count',
      '.notification-count',
      '.notification-badge',
      '.alert-badge',
      '[data-alert-count]',
      '[data-notification-count]',
      '[aria-label*="alerta" i][role="status"]',
      '[aria-label*="notificacion" i][role="status"]'
    ].join(',')).forEach?.(n=>n.remove());
    return String(clone.innerText||clone.textContent||el.getAttribute('aria-label')||el.title||'').replace(/\s+/g,' ').trim();
  }
  function visibleSnapshot(){
    const mod=currentModule();
    const headings=[...document.querySelectorAll('h1,h2,h3,h4')].filter(isModuleVisible).map(x=>String(x.textContent||'').replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,36);
    const buttons=[...document.querySelectorAll('button,[role="button"],input[type="button"],input[type="submit"]')].filter(isModuleVisible).map(visibleControlText).filter(Boolean).slice(0,60);
    const links=[...document.querySelectorAll('a[href]')].filter(isModuleVisible).map(visibleControlText).filter(Boolean).slice(0,40);
    const labels=[...document.querySelectorAll('label')].filter(isModuleVisible).map(x=>String(x.textContent||'').replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,50);
    return {modulo_actual:{id:mod.id,nombre:mod.label,ruta:location.pathname},titulo_documento:document.title||'',encabezados:headings,botones_visibles:buttons,enlaces_visibles:links,campos_y_etiquetas:labels,texto_visible:cleanVisibleText(document.body,5200)};
  }
  function moduleContext(userText){
    try{if(typeof window.LDH_AI_CONTEXT_PROVIDER==='function')return window.LDH_AI_CONTEXT_PROVIDER(userText)||null;}catch(e){return {error:'context_provider: '+String(e?.message||e)};}
    try{if(window.LDH_AI_CONTEXT&&typeof window.LDH_AI_CONTEXT==='object')return window.LDH_AI_CONTEXT;}catch(_){}
    return null;
  }
  function moduleListPrompt(){return MODULES.map(m=>m.id+'='+m.label+' ('+m.path+')').join('; ');}
  function explicitNavigation(textValue){
    const q=normGlobal(textValue);
    if(!/(^|\b)(abre|abrir|abreme|ábreme|ve|vete|ir|vamos|entra|entrar|llevame|llévame|cambia|cambiar|navega|navegar)(\b|$)/.test(q))return null;
    // R67: los terminales incluidos en el catálogo ya no se excluyen de la navegación global.
    const candidates=[];
    for(const m of MODULES){for(const a of [m.label,...m.aliases]){const n=normGlobal(a);if(n&&q.includes(n))candidates.push({m,len:n.length});}}
    candidates.sort((a,b)=>b.len-a.len); if(!candidates.length)return null;
    const target=candidates[0].m,cur=currentModule();
    if(target.id===cur.id)return {same:true,id:target.id,label:target.label,message:'Ya estás en '+target.label+'.'};
    return {id:target.id,label:target.label,url:moduleUrl(target.id)};
  }
  function navigate(id){const url=moduleUrl(id);if(url)location.href=url;}
  function parseReply(raw){
    const s=String(raw||''); const m=s.match(/\[\[NAVEGAR:([a-z0-9_-]+)\]\]/i); if(!m)return {text:s,navigate:''};
    const id=m[1].toLowerCase(); const ok=MODULES.some(x=>x.id===id); return {text:s.replace(m[0],'').trim()||('Abriendo '+(MODULES.find(x=>x.id===id)?.label||id)+'…'),navigate:ok?id:''};
  }
  const LOCAL_HELP_CSS=`
.ldh-ai-help-root{border:1px solid rgba(34,211,238,.40)!important;border-radius:12px!important;background:rgba(2,15,30,.62)!important;overflow:hidden!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important}
.ldh-ai-help-group{border:1px solid rgba(100,116,139,.28)!important;border-radius:9px!important;background:rgba(2,12,26,.62)!important;overflow:hidden!important;transition:border-color .16s ease,box-shadow .16s ease!important}
.ldh-ai-help-root>summary,.ldh-ai-help-group>summary{list-style:none!important;cursor:pointer!important;user-select:none!important;-webkit-user-select:none!important}
.ldh-ai-help-root>summary::-webkit-details-marker,.ldh-ai-help-group>summary::-webkit-details-marker{display:none!important}
.ldh-ai-help-root>summary{min-height:44px!important;display:grid!important;grid-template-columns:26px 1fr auto 16px!important;align-items:center!important;gap:8px!important;padding:8px 10px!important;color:#fff!important;font-size:11.6px!important;font-weight:950!important;background:linear-gradient(180deg,#0b3658 0%,#072a48 100%)!important;letter-spacing:.01em!important}
.ldh-ai-help-root[open]>summary{border-bottom:1px solid rgba(34,211,238,.34)!important;box-shadow:0 5px 14px rgba(2,12,27,.22)!important}
.ldh-ai-help-badge{padding:3px 7px!important;border:1px solid rgba(74,222,128,.48)!important;border-radius:999px!important;background:rgba(22,163,74,.17)!important;color:#9af4b7!important;font-size:8px!important;font-weight:950!important;white-space:nowrap!important;letter-spacing:.04em!important}
.ldh-ai-help-chevron{color:#59ddff!important;font-size:14px!important;text-align:right!important;transition:transform .16s ease!important}.ldh-ai-help-root[open]>summary .ldh-ai-help-chevron,.ldh-ai-help-group[open]>summary .ldh-ai-help-chevron{transform:rotate(180deg)!important}
.ldh-ai-help-body{display:grid!important;gap:8px!important;padding:9px!important;background:rgba(1,11,24,.34)!important}
.ldh-ai-help-group>summary{min-height:38px!important;display:grid!important;grid-template-columns:22px 1fr 16px!important;align-items:center!important;gap:7px!important;padding:7px 9px!important;color:#c9daea!important;font-size:10.4px!important;font-weight:880!important;background:rgba(12,28,49,.76)!important;border-left:3px solid rgba(100,116,139,.55)!important}
.ldh-ai-help-group-help{border-color:rgba(56,189,248,.52)!important;background:rgba(8,47,73,.30)!important}.ldh-ai-help-group-help>summary{border-left-color:#38bdf8!important;background:linear-gradient(90deg,rgba(14,165,233,.42) 0%,rgba(8,72,110,.32) 58%,rgba(7,30,52,.94) 100%)!important;color:#dff7ff!important}
.ldh-ai-help-group-query{border-color:rgba(167,139,250,.55)!important;background:rgba(69,35,119,.28)!important}.ldh-ai-help-group-query>summary{border-left-color:#a78bfa!important;background:linear-gradient(90deg,rgba(124,58,237,.42) 0%,rgba(82,46,140,.31) 58%,rgba(20,24,53,.94) 100%)!important;color:#f0e9ff!important}
.ldh-ai-help-group-open{border-color:rgba(52,211,153,.55)!important;background:rgba(5,86,65,.27)!important}.ldh-ai-help-group-open>summary{border-left-color:#34d399!important;background:linear-gradient(90deg,rgba(16,185,129,.42) 0%,rgba(11,104,78,.30) 58%,rgba(6,34,38,.94) 100%)!important;color:#e4fff5!important}
.ldh-ai-help-group[open]{box-shadow:0 0 0 1px rgba(255,255,255,.05)!important}
.ldh-ai-help-group[open]>summary{color:#fff!important;font-size:10.8px!important;font-weight:950!important}
.ldh-ai-help-group-help[open]{border-color:#38bdf8!important;box-shadow:0 0 0 1px rgba(56,189,248,.18),0 6px 18px rgba(14,165,233,.10)!important}.ldh-ai-help-group-help[open]>summary{background:linear-gradient(90deg,rgba(14,165,233,.60) 0%,rgba(8,92,138,.44) 56%,rgba(7,31,53,.97) 100%)!important}
.ldh-ai-help-group-query[open]{border-color:#a78bfa!important;box-shadow:0 0 0 1px rgba(167,139,250,.18),0 6px 18px rgba(124,58,237,.10)!important}.ldh-ai-help-group-query[open]>summary{background:linear-gradient(90deg,rgba(124,58,237,.60) 0%,rgba(91,56,154,.44) 56%,rgba(21,24,54,.97) 100%)!important}
.ldh-ai-help-group-open[open]{border-color:#34d399!important;box-shadow:0 0 0 1px rgba(52,211,153,.18),0 6px 18px rgba(16,185,129,.10)!important}.ldh-ai-help-group-open[open]>summary{background:linear-gradient(90deg,rgba(16,185,129,.60) 0%,rgba(12,112,83,.44) 56%,rgba(6,35,39,.97) 100%)!important}
.ldh-ai-help-items{display:grid!important;gap:5px!important;padding:7px 7px 8px 17px!important;border-top:1px solid rgba(148,163,184,.10)!important;background:rgba(0,8,20,.34)!important;position:relative!important}
.ldh-ai-help-items:before{content:''!important;position:absolute!important;left:8px!important;top:8px!important;bottom:8px!important;width:1px!important;background:rgba(100,116,139,.30)!important}
.ldh-ai-help-group-help .ldh-ai-help-items{background:rgba(6,37,59,.58)!important}.ldh-ai-help-group-query .ldh-ai-help-items{background:rgba(39,25,72,.54)!important}.ldh-ai-help-group-open .ldh-ai-help-items{background:rgba(5,49,40,.54)!important}.ldh-ai-help-group-help .ldh-ai-help-items:before{background:#38bdf8!important}.ldh-ai-help-group-query .ldh-ai-help-items:before{background:#a78bfa!important}.ldh-ai-help-group-open .ldh-ai-help-items:before{background:#34d399!important}
.ldh-ai-help-items button{width:100%!important;min-height:30px!important;display:grid!important;grid-template-columns:18px 1fr 12px!important;align-items:center!important;gap:6px!important;padding:5px 7px!important;border:1px solid rgba(71,85,105,.34)!important;border-radius:7px!important;background:rgba(3,15,31,.86)!important;color:#bcd0e1!important;text-align:left!important;font-size:9.25px!important;font-weight:760!important;cursor:pointer!important;box-shadow:none!important}
.ldh-ai-help-items button>span:first-child{color:#7894ad!important;font-size:10px!important;text-align:center!important}.ldh-ai-help-group-help>summary>span:first-child,.ldh-ai-help-group-help>summary .ldh-ai-help-chevron{color:#67d9ff!important}.ldh-ai-help-group-query>summary>span:first-child,.ldh-ai-help-group-query>summary .ldh-ai-help-chevron{color:#c4b5fd!important}.ldh-ai-help-group-open>summary>span:first-child,.ldh-ai-help-group-open>summary .ldh-ai-help-chevron{color:#6ee7b7!important}.ldh-ai-help-items button:hover{border-color:rgba(56,189,248,.72)!important;background:rgba(10,44,72,.78)!important;color:#f1f9ff!important}.ldh-ai-help-items button:disabled{opacity:.45!important;cursor:wait!important}
.ldh-ai-help-items .arr{color:#38bdf8!important;text-align:right!important;font-size:12px!important}.ldh-ai-help-modules{max-height:240px!important;overflow:auto!important;scrollbar-width:thin!important;scrollbar-color:#1e749a #061224!important}
.ldh-ai-help-modules button{margin-left:4px!important;width:calc(100% - 4px)!important;border-color:rgba(52,211,153,.18)!important;background:rgba(2,20,30,.84)!important;color:#b7cbd6!important}.ldh-ai-help-modules button>span:first-child{color:#62c7a1!important}.ldh-ai-help-modules button:hover{border-color:rgba(52,211,153,.64)!important;background:rgba(5,63,57,.33)!important;color:#effff8!important}
.ldh-ai-help-note{margin:2px 4px 0!important;padding-top:3px!important;color:#6f879b!important;font-size:7.9px!important;line-height:1.35!important}
`;
  const R69_VOICE_CSS=`.ldh-ai-voice-review{display:grid!important;gap:7px!important;padding:8px!important;margin:0 0 8px!important;background:linear-gradient(140deg,#093f7b,#061e45)!important;border:1px solid #38bdf8!important;border-radius:10px!important;color:#fff!important}
.ldh-ai-voice-review[hidden],.ldh-ai-voice-suggest[hidden]{display:none!important}
.ldh-ai-voice-heading{display:flex!important;justify-content:space-between!important;gap:8px!important;align-items:center!important;font-size:10.5px!important;font-weight:850!important}
.ldh-ai-voice-review .ldh-ai-voice-cancel{width:24px!important;height:24px!important;min-width:24px!important;padding:0!important;border-radius:6px!important;border:1px solid #94caff!important;background:rgba(3,18,41,.75)!important;color:#fff!important;font-size:17px!important;cursor:pointer!important}
#ldhAiVoiceDraft{width:100%!important;min-height:43px!important;max-height:94px!important;resize:vertical!important;border:1px solid rgba(125,211,252,.5)!important;background:#082349!important;border-radius:7px!important;color:#fff!important;padding:7px!important;font-size:11px!important}
.ldh-ai-voice-actions{display:flex!important;justify-content:flex-end!important;gap:7px!important;align-items:center!important}
.ldh-ai-voice-review .ldh-ai-voice-confirm,.ldh-ai-voice-review .ldh-ai-voice-use{background:#0ea5e9!important;border:1px solid #7dd3fc!important;border-radius:7px!important;color:#04203a!important;font-weight:850!important;padding:6px 8px!important;font-size:10.5px!important;cursor:pointer!important}
.ldh-ai-voice-suggest{border:1px solid #0ea5e9!important;border-radius:7px!important;padding:7px!important;background:#061b3c!important;font-size:10.5px!important;line-height:1.45!important}
.ldh-ai-voice-review button:focus-visible,.ldh-ai-voice-review textarea:focus-visible{outline:2px solid #fde68a!important;outline-offset:2px!important}
`;
  function mountStyles(){if(document.getElementById('LDH_AI_GLOBAL_STYLE'))return;const st=document.createElement('style');st.id='LDH_AI_GLOBAL_STYLE';st.textContent=GLOBAL_CSS+LOCAL_HELP_CSS+R69_VOICE_CSS;(document.head||document.documentElement).appendChild(st);}
  function dockHtml(){
    const moduleButtons=MODULES.map(m=>`<button type="button" data-ia-open-module="${m.id}" data-ia-local-label="Abrir ${m.label}"><span>↗</span><span>${m.label}</span><span class="arr">›</span></button>`).join('');
    return `<aside class="ldh-ai-dock" id="ldhFutureAiDock" aria-label="Asistente IA global de Gestión Taller">
    <div class="ldh-ai-head"><img class="ldh-ai-approved-head" alt="Asistente IA · En línea" src="${APPROVED_LOGO}"><span class="ldh-ai-version-label" title="${GLOBAL_VERSION}" style="margin-left:auto;font-size:10px;line-height:1;padding:4px 6px;border:1px solid rgba(125,180,205,.40);border-radius:5px;color:#c3d5e6;background:rgba(4,20,36,.35);font-weight:700;white-space:nowrap">${GLOBAL_VERSION.match(/R[0-9]+/)?.[0]||GLOBAL_VERSION}</span><button class="ldh-ai-expand-btn" type="button" title="Ampliar / reducir panel IA">↗</button></div>
    <div class="ldh-ai-scroll" id="ldhFutureAiScroll">
      <div class="ldh-ai-welcome"><b>Hola, soy tu asistente de Los del Hierro's</b><p id="ldhAiModuleWelcome">Puedo ayudarte a moverte e interactuar con Gestión Taller.</p></div>
      <div class="ldh-ai-suggestions"><h4>¿En qué puedo ayudarte hoy?</h4>
        <label for="ldhAiProviderSelect" style="display:block;font-size:11px;font-weight:700;color:#c9e3f5;margin:8px 0 4px">Motor de IA</label>
        <select id="ldhAiProviderSelect" aria-label="Motor de IA" style="width:100%;border:1px solid #24769d;border-radius:9px;background:#092740;color:#f3fbff;padding:8px;font-size:12px;font-weight:700">
          <option value="auto">Automático · Cloudflare, respaldo Groq</option>
          <option value="cloudflare">Cloudflare · Gemma 4</option>
          <option value="groq">Groq · GPT-OSS 120B</option>
        </select>
        <details class="ldh-ai-help-root" id="ldhAiQuickHelp">
          <summary><span>☰</span><span>Ayudas rápidas</span><span class="ldh-ai-help-badge">SIN GROQ</span><span class="ldh-ai-help-chevron">⌄</span></summary>
          <div class="ldh-ai-help-body">
            <details class="ldh-ai-help-group ldh-ai-help-group-help">
              <summary><span>▥</span><span>Ayuda del módulo</span><span class="ldh-ai-help-chevron">⌄</span></summary>
              <div class="ldh-ai-help-items">
                <button type="button" data-ia-local-action="explain" data-ia-local-label="Explícame este módulo"><span>▥</span><span>Explicar este módulo</span><span class="arr">›</span></button>
                <button type="button" data-ia-local-action="guide" data-ia-local-label="Guíame paso a paso"><span>▣</span><span>Guíame paso a paso</span><span class="arr">›</span></button>
                <button type="button" data-ia-local-action="review" data-ia-local-label="Revisa esta pantalla"><span>▤</span><span>Revisar esta pantalla</span><span class="arr">›</span></button>
              </div>
            </details>
            <details class="ldh-ai-help-group ldh-ai-help-group-query">
              <summary><span>⌕</span><span>Consultas rápidas</span><span class="ldh-ai-help-chevron">⌄</span></summary>
              <div class="ldh-ai-help-items">
                <button type="button" data-ia-local-action="summary" data-ia-local-label="Muéstrame un resumen local"><span>Σ</span><span>Resumen local</span><span class="arr">›</span></button>
                <button type="button" data-ia-local-action="actions" data-ia-local-label="¿Qué acciones tengo aquí?"><span>☷</span><span>Acciones disponibles</span><span class="arr">›</span></button>
                <button type="button" data-ia-local-action="where" data-ia-local-label="¿Dónde estoy?"><span>⌂</span><span>¿Dónde estoy?</span><span class="arr">›</span></button>
                <button type="button" data-ia-local-action="modules" data-ia-local-label="Muéstrame los módulos disponibles"><span>?</span><span>Módulos disponibles</span><span class="arr">›</span></button>
              </div>
            </details>
            <details class="ldh-ai-help-group ldh-ai-help-group-open">
              <summary><span>↗</span><span>Abrir módulo</span><span class="ldh-ai-help-chevron">⌄</span></summary>
              <div class="ldh-ai-help-items ldh-ai-help-modules">${moduleButtons}</div>
            </details>
            <div class="ldh-ai-help-note">Estas ayudas se ejecutan en local y nunca consumen Groq. Iremos añadiendo aquí nuevas funciones deterministas.</div>
          </div>
        </details>
      </div>
      <div class="ldh-ai-chat" id="ldhFutureAiMessages"></div>
    </div>
    <div class="ldh-ai-composer">
      <div class="ldh-ai-voice-review" id="ldhAiVoiceReview" hidden>
        <div class="ldh-ai-voice-heading"><span>🎙 Comprueba lo que he entendido</span><button class="ldh-ai-voice-cancel" id="ldhAiVoiceCancel" type="button" title="Cancelar este dictado">×</button></div>
        <textarea id="ldhAiVoiceDraft" rows="2" aria-label="Texto transcrito, puedes corregirlo"></textarea>
        <div class="ldh-ai-voice-suggest" id="ldhAiVoiceSuggest" hidden><div id="ldhAiVoiceSuggestedText"></div><div class="ldh-ai-voice-actions"><button class="ldh-ai-voice-use" id="ldhAiVoiceUse" type="button">✓ Sí, usar corrección</button></div></div>
        <div class="ldh-ai-voice-actions"><button class="ldh-ai-voice-confirm" id="ldhAiVoiceConfirm" type="button">Enviar consulta</button></div>
      </div><div class="ldh-ai-inputbar"><button class="ldh-ai-attach" type="button" title="Adjuntar (preparado para futura IA)">⌕</button><textarea id="ldhFutureAiInput" rows="1" placeholder="Escribe tu consulta aquí..."></textarea><button class="ldh-ai-send" id="ldhFutureAiSend" type="button" title="Enviar a la IA">➤</button></div><div class="ldh-ai-walkie-row"><button class="ldh-ai-walkie" id="ldhFutureAiMic" type="button" title="Mantén pulsado para hablar y suelta para enviar">🎙 Mantén pulsado</button><span class="ldh-ai-walkie-note" id="ldhFutureAiMicNote">Whisper Large V3 · español ES · mantén pulsado para hablar</span></div><div class="ldh-ai-clear-row"><button class="ldh-ai-clear" id="ldhFutureAiClear" type="button" title="Borra solo esta conversación de IA">🗑 Limpiar diálogo</button></div><div class="ldh-ai-future-note" id="ldhFutureAiStatus">IA central · comprobando conexión…</div></div>
  </aside>`;}
  function mountDock(){
    if(document.getElementById('ldhFutureAiDock'))return document.getElementById('ldhFutureAiDock');
    const wrap=document.createElement('div');wrap.innerHTML=dockHtml();const dock=wrap.firstElementChild;const mod=currentModule();
    if(mod.id==='menu'){document.body.classList.add('ldh-ai-global-menu');const app=document.querySelector('.app');(app||document.body).appendChild(dock);}
    else{document.body.classList.add('ldh-ai-global-module');document.body.appendChild(dock);}
    const p=dock.querySelector('#ldhAiModuleWelcome');if(p)p.textContent='Módulo actual: '+mod.label+'. Puedo guiarte, consultar lo visible y abrir otros módulos de Gestión Taller.';
    const exp=dock.querySelector('.ldh-ai-expand-btn');if(exp)exp.addEventListener('click',()=>{document.body.classList.toggle('ldh-ai-global-expanded');exp.textContent=document.body.classList.contains('ldh-ai-global-expanded')?'↙':'↗';});
    return dock;
  }
  mountStyles(); mountDock();
  function bindLocalHelpAccordion(){
    const root=document.getElementById('ldhAiQuickHelp');
    if(!root)return;
    const groups=Array.from(root.querySelectorAll('.ldh-ai-help-body > details.ldh-ai-help-group'));
    groups.forEach(group=>group.addEventListener('toggle',()=>{
      if(!group.open)return;
      groups.forEach(other=>{if(other!==group&&other.open)other.open=false;});
    }));
  }
  bindLocalHelpAccordion();
  window.__LDH_AI_GLOBAL_LOAD_HISTORY__=loadHistory;
  window.__LDH_AI_GLOBAL_SAVE_HISTORY__=saveHistory;
  window.__LDH_AI_GLOBAL_VISIBLE__=visibleSnapshot;
  window.__LDH_AI_GLOBAL_CONTEXT__=moduleContext;
  window.__LDH_AI_GLOBAL_MODULE__=currentModule;
  window.__LDH_AI_GLOBAL_MODULES__=MODULES;
  window.__LDH_AI_GLOBAL_MODULE_LIST__=moduleListPrompt;
  window.__LDH_AI_GLOBAL_TRY_NAV__=explicitNavigation;
  window.__LDH_AI_GLOBAL_NAVIGATE__=navigate;
  window.__LDH_AI_GLOBAL_PARSE_REPLY__=parseReply;
  window.LDH_AI_GLOBAL={version:GLOBAL_VERSION,currentModule,modules:MODULES,navigate,visibleSnapshot};


  const BRIDGE='https://gestion-taller-ia.taller-mantenimiento.workers.dev';
  const EXPECTED_MODEL='openai/gpt-oss-120b';
  const input=document.getElementById('ldhFutureAiInput');
  const messages=document.getElementById('ldhFutureAiMessages');
  const scroll=document.getElementById('ldhFutureAiScroll');
  const sendBtn=document.getElementById('ldhFutureAiSend');
  const status=document.getElementById('ldhFutureAiStatus');
  const mic=document.getElementById('ldhFutureAiMic');
  const micNote=document.getElementById('ldhFutureAiMicNote');
  const voiceReview=document.getElementById('ldhAiVoiceReview');
  const voiceDraft=document.getElementById('ldhAiVoiceDraft');
  const voiceCancel=document.getElementById('ldhAiVoiceCancel');
  const voiceConfirm=document.getElementById('ldhAiVoiceConfirm');
  const voiceSuggest=document.getElementById('ldhAiVoiceSuggest');
  const voiceSuggestedText=document.getElementById('ldhAiVoiceSuggestedText');
  const voiceUse=document.getElementById('ldhAiVoiceUse');
  const clearBtn=document.getElementById('ldhFutureAiClear');
  if(!input||!messages||!sendBtn)return;

  const IA_PROVIDER_STORAGE='ldh_ai_provider_r31';
  function storedProvider(){
    try{const v=localStorage.getItem(IA_PROVIDER_STORAGE);return ['auto','cloudflare','groq'].includes(v)?v:'auto';}catch(_){return 'auto'}
  }
  const providerSelect=document.getElementById('ldhAiProviderSelect');
  if(providerSelect){
    providerSelect.value=storedProvider();
    providerSelect.addEventListener('change',()=>{
      if(state.busy)return;
      try{localStorage.setItem(IA_PROVIDER_STORAGE,providerSelect.value)}catch(_){}
      setStatus('Motor seleccionado: '+({auto:'Automático (Cloudflare → Groq)',cloudflare:'Cloudflare Gemma 4',groq:'Groq GPT-OSS 120B'}[providerSelect.value]||'Automático'),'ok');
    });
  }
  const state={busy:false,history:(window.__LDH_AI_GLOBAL_LOAD_HISTORY__?.()||[]),health:null,recorder:null,stream:null,chunks:[],micHold:false,micReleaseRequested:false,micTimer:null,groqCooldownUntil:0,groqCalls:0};
  const text=v=>String(v==null?'':v);
  /* IA ROUTER R30 - OT exacta y contexto minimo */
  function otRefFromText(value){
    const m=text(value).toUpperCase().match(/\bOT[\s_-]*(\d{6})[\s_-]*(\d{3})(?:[\s_-]*([A-Z]{1,3}))?\b/);
    return m?'OT-'+m[1]+'-'+m[2]+(m[3]?'-'+m[3]:''):'';
  }
  function intentOf(value){
    const ref=otRefFromText(value),q=norm(value);
    if(ref)return {accion:/\b(donde|ubicacion|localizacion|fase|estado|esta|encuentra)\b/.test(q)?'consultar_ubicacion_ot':'consultar_ot',ref,soloLectura:true};
    return {accion:/\b(stock|material|barra|pletina)\b/.test(q)?'consultar_stock':/\b(fabric|pintura|almacen|entrega)\b/.test(q)?'consultar_flujo':'consulta_general',soloLectura:true};
  }
  window.LDH_AI_INTENT_ROUTER_R30={route:intentOf,version:'R30',readOnly:true};
  function esc(s){return text(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function setStatus(label,kind=''){
    if(!status)return;
    status.textContent=label;
    status.className='ldh-ai-future-note'+(kind?' '+kind:'');
  }
  function setBusy(on,label){
    state.busy=!!on;
    sendBtn.disabled=state.busy;
    if(providerSelect)providerSelect.disabled=state.busy;
    document.querySelectorAll('[data-ia-prompt],[data-ia-local-action],[data-ia-open-module]').forEach(b=>b.disabled=state.busy);
    if(mic&&!state.micHold)mic.disabled=state.busy;
    if(clearBtn)clearBtn.disabled=state.busy;
    if(label)setStatus(label,state.busy?'busy':'');
  }
  function ldhAiNormalizeReadable(value){
    let s=text(value).replace(/\r/g,'');
    // El panel lateral no renderiza TeX/LaTeX. Convertimos las formas habituales a texto legible.
    s=s.replace(/\\\[/g,'\n').replace(/\\\]/g,'\n').replace(/\\\(/g,'').replace(/\\\)/g,'');
    for(let i=0;i<4;i++){
      s=s.replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^{}]*)\}/g,'$1');
      s=s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,'($1 / $2)');
    }
    s=s.replace(/\\times\b/g,'×').replace(/\\cdot\b/g,'×').replace(/\\div\b/g,'÷');
    s=s.replace(/(?:\\,|\\;|\\:|\\!|\\quad|\\qquad)/g,' ');
    s=s.replace(/\\(?:left|right)\b/g,'');
    s=s.replace(/\$\$/g,'').replace(/\$/g,'');
    s=s.replace(/\^\{([^{}]+)\}/g,'^$1').replace(/_\{([^{}]+)\}/g,'_$1');
    s=s.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n');
    return s.trim();
  }
  function ldhAiInlineFormat(value){
    let out=esc(ldhAiNormalizeReadable(value));
    out=out.replace(/`([^`\n]+)`/g,'<code>$1</code>');
    out=out.replace(/\*\*([^*\n](?:.*?[^*\n])?)\*\*/g,'<strong>$1</strong>');
    return out;
  }
  function ldhAiCompactPaintCalculation(value){
    const raw=ldhAiNormalizeReadable(value);
    const s=raw.replace(/\*\*/g,'').replace(/`/g,'');
    if(!/c[aá]lculo de pintura y disolvente/i.test(s) || !/paso a paso/i.test(s)) return '';
    const one=(re)=>{const m=s.match(re);return m&&m[1]?String(m[1]).trim().replace(/[.;,]+$/,''):'';};
    const lastQty=(segment,unitRe)=>{
      if(!segment) return '';
      const hits=[...segment.matchAll(new RegExp('([0-9]+(?:[.,][0-9]+)?)\\s*'+unitRe,'gi'))];
      return hits.length ? (hits[hits.length-1][1]+' '+(unitRe==='L'?'L':unitRe.replace('\\s*',' '))) : '';
    };
    const surface=one(/Superficie total a pintar:\s*([0-9]+(?:[.,][0-9]+)?\s*m²)/i);
    const color=one(/Pintura seleccionada:\s*([^\n.]+)/i);
    const factor=one(/Factor de consumo:\s*([^\n(]+)/i);
    const hands=one(/N[uú]mero de manos configuradas:\s*([0-9]+(?:[.,][0-9]+)?)/i);
    const pureSeg=one(/Pintura pura necesaria([\s\S]*?)(?=\n\s*2[.)]\s*Disolvente|\n\s*Disolvente\s*\()/i);
    const solvSeg=one(/Disolvente\s*\(15[^\n]*\)([\s\S]*?)(?=\n\s*3[.)]\s*Mezcla|\n\s*Mezcla total)/i);
    const mixSeg=one(/Mezcla total\s*\(pintura \+ disolvente\)([\s\S]*?)(?=\n\s*4[.)]\s*Equivalentes|\n\s*Equivalentes en envases)/i);
    const pure=lastQty(pureSeg,'L');
    const solvent=lastQty(solvSeg,'L');
    const mixture=lastQty(mixSeg,'L');
    const bottles=one(/Botes de 4\s*L[^\n]*[\s\S]{0,120}?=\s*([0-9]+(?:[.,][0-9]+)?\s*botes?)/i);
    const bidons=one(/Bidones de 25\s*L[^\n]*[\s\S]{0,120}?=\s*([0-9]+(?:[.,][0-9]+)?\s*bidones?)/i);
    const rows=[];
    if(surface) rows.push(['Superficie',surface]);
    if(color) rows.push(['Color',color]);
    if(pure) rows.push(['Pintura pura',pure]);
    if(solvent) rows.push(['Disolvente',solvent]);
    if(mixture) rows.push(['Mezcla total',mixture]);
    if(bottles) rows.push(['Botes de 4 L',bottles]);
    if(bidons) rows.push(['Bidones de 25 L',bidons]);
    if(rows.length<4) return '';
    let html='<h4>Resultado del cálculo</h4><div class="ldh-ai-table-wrap"><table class="ldh-ai-cols-2"><thead><tr><th>Dato</th><th>Valor</th></tr></thead><tbody>';
    html+=rows.map(r=>'<tr><td>'+ldhAiInlineFormat(r[0])+'</td><td><strong>'+ldhAiInlineFormat(r[1])+'</strong></td></tr>').join('');
    html+='</tbody></table></div>';
    const base=[];
    if(factor) base.push('factor '+factor);
    if(hands) base.push(hands+' manos');
    if(base.length) html+='<p><strong>Base:</strong> '+base.map(ldhAiInlineFormat).join(' · ')+'</p>';
    return html;
  }
  function ldhAiIsTableSeparator(line){
    const cells=String(line||'').trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim());
    return cells.length>1 && cells.every(v=>/^:?-{3,}:?$/.test(v));
  }
  function ldhAiTableCells(line){
    return String(line||'').trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim());
  }
  function ldhAiRichHtml(value){
    const compact=ldhAiCompactPaintCalculation(value);
    if(compact) return compact;
    const lines=ldhAiNormalizeReadable(value).split('\n');
    let html='',i=0;
    const isBullet=line=>/^\s*[-*]\s+/.test(line);
    const isNumber=line=>/^\s*\d+[.)]\s+/.test(line);
    const isHeading=line=>/^\s*#{1,4}\s+/.test(line);
    const isFormula=line=>false;
    while(i<lines.length){
      const line=lines[i];
      if(!String(line).trim()){i++;continue;}
      if(isHeading(line)){
        html+='<h4>'+ldhAiInlineFormat(String(line).replace(/^\s*#{1,4}\s+/,''))+'</h4>';i++;continue;
      }
      if(line.includes('|') && i+1<lines.length && ldhAiIsTableSeparator(lines[i+1])){
        const head=ldhAiTableCells(line);
        i+=2;
        const rows=[];
        while(i<lines.length && lines[i].includes('|') && String(lines[i]).trim()){rows.push(ldhAiTableCells(lines[i]));i++;}
        html+='<div class="ldh-ai-table-wrap"><table class="ldh-ai-cols-'+Math.min(4,Math.max(2,head.length))+'"><thead><tr>'+head.map(c=>'<th>'+ldhAiInlineFormat(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+head.map((_,idx)=>'<td>'+ldhAiInlineFormat(r[idx]||'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
        continue;
      }
      if(isBullet(line)){
        const items=[];
        while(i<lines.length && isBullet(lines[i])){items.push(String(lines[i]).replace(/^\s*[-*]\s+/,''));i++;}
        html+='<ul>'+items.map(v=>'<li>'+ldhAiInlineFormat(v)+'</li>').join('')+'</ul>';
        continue;
      }
      if(isNumber(line)){
        const items=[];
        let start=Number((String(line).match(/^\s*(\d+)/)||[])[1]||1);
        while(i<lines.length && isNumber(lines[i])){items.push(String(lines[i]).replace(/^\s*\d+[.)]\s+/,''));i++;}
        html+='<ol'+(start!==1?' start="'+start+'"':'')+'>'+items.map(v=>'<li>'+ldhAiInlineFormat(v)+'</li>').join('')+'</ol>';
        continue;
      }
      if(isFormula(line)){
        html+='<div class="ldh-ai-formula">'+ldhAiInlineFormat(line)+'</div>';i++;continue;
      }
      const para=[line];i++;
      while(i<lines.length && String(lines[i]).trim() && !isHeading(lines[i]) && !(lines[i].includes('|') && i+1<lines.length && ldhAiIsTableSeparator(lines[i+1])) && !isBullet(lines[i]) && !isNumber(lines[i]) && !isFormula(lines[i])){para.push(lines[i]);i++;}
      html+='<p>'+para.map(ldhAiInlineFormat).join('<br>')+'</p>';
    }
    return html || ldhAiInlineFormat(value);
  }
  function addMessage(role,content,{persist=true}={}){
    const row=document.createElement('div');
    row.className='ldh-ai-msg-row'+(role==='user'?' user':'');
    const meta=role==='user'?'Tú':(role==='error'?'Sistema':'Asistente IA');
    const klass=role==='error'?' error':(role==='system'?' system':'');
    const rendered=role==='user' ? esc(content) : ldhAiRichHtml(content);
    row.innerHTML=(role==='user'?'':'<div class="ldh-ai-mini-avatar">✦</div>')+
      '<div class="ldh-ai-msg-wrap"><div class="ldh-ai-meta">'+meta+'</div><div class="ldh-ai-bubble'+klass+'">'+rendered+'</div></div>';
    messages.appendChild(row);
    if(scroll)scroll.scrollTop=scroll.scrollHeight;
    if(persist&&['user','assistant','error'].includes(role)){
      state.history.push({role,content:String(content||'').slice(0,5500),at:Date.now()});
      state.history=state.history.slice(-60);
      saveHistory(state.history);
    }
  }
  function resetMessages(message){
    messages.innerHTML='';
    if(message)addMessage('assistant',message);
  }
  function restoreConversation(){
    const items=state.history.filter(row=>!(row?.role==='assistant'&&
      /^IA central conectada\. Soy el mismo asistente/.test(String(row.content||''))));
    if(!items.length)return false;
    messages.innerHTML='';
    items.forEach(row=>{if(row&&row.role&&row.content)addMessage(
      row.role==='error'?'error':row.role==='assistant'?'assistant':'user',row.content,{persist:false});});
    return true;
  }
  function clearConversation(){
    if(state.busy)return;
    if(!confirm('¿Limpiar esta conversación de IA? No se borrará ningún dato de Gestión Taller.'))return;
    state.history=[];
    window.__LDH_AI_GLOBAL_SAVE_HISTORY__?.(state.history);
    input.value='';
    resetMessages('');
    try{localStorage.removeItem('ldh_ai_last_calc_r69');}catch(_){}
    if(messages.parentElement)messages.parentElement.scrollTop=0;
    const model=text(state.health?.model||EXPECTED_MODEL).replace('openai/','');
    if(state.health?.hasKey)setStatus('IA central · '+model+' · '+(window.__LDH_AI_GLOBAL_MODULE__?.().label||'Gestión Taller')+' · en línea','ok');
  }
  async function bridge(path,body,method='POST'){
    const opt={method,headers:{'Content-Type':'application/json'}};
    if(method!=='GET')opt.body=JSON.stringify(body||{});
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),65000);
    opt.signal=controller.signal;
    try{
      const res=await fetch(BRIDGE+path,opt);
      const raw=await res.text();
      let obj={};
      try{obj=JSON.parse(raw)}catch(_){obj={error:raw||('HTTP '+res.status)}}
      if(!res.ok){
        const e=new Error(obj?.providerMessage||obj?.error||('HTTP '+res.status));
        e.status=res.status;e.details=obj;throw e;
      }
      return obj;
    }finally{clearTimeout(timer);}
  }
  function cleanDomText(node,max=1800){
    if(!node)return'';
    return text(node.innerText||node.textContent||'').replace(/\s+/g,' ').trim().slice(0,max);
  }
  function norm(v){
    return text(v).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9._xø-]+/g,' ').replace(/\s+/g,' ').trim();
  }
  function num(v){
    const n=Number(String(v==null?'':v).replace(',','.'));
    return Number.isFinite(n)?n:0;
  }
  function parseJson(v,fallback){
    if(v&&typeof v==='object')return v;
    try{return v?JSON.parse(v):fallback;}catch(_){return fallback;}
  }
  function readStore(key){
    try{const v=localStorage.getItem(key);if(v)return v;}catch(_){}
    try{const v=sessionStorage.getItem(key);if(v)return v;}catch(_){}
    return '';
  }
  function firstValue(obj,keys,fallback=''){
    for(const k of keys){const v=obj?.[k];if(v!==undefined&&v!==null&&v!=='')return v;}
    return fallback;
  }
  function firstNumber(obj,keys){
    for(const k of keys){const v=obj?.[k];if(v!==undefined&&v!==null&&v!==''){const n=num(v);if(Number.isFinite(n))return n;}}
    return 0;
  }
  function tokensFor(q){
    const stop=new Set(['que','qué','cual','cuál','cuales','cuáles','cuanto','cuánto','cuantos','cuántos','cuantas','cuántas','hay','tenemos','queda','quedan','dime','muestra','muestrame','muéstrame','el','la','los','las','un','una','unos','unas','de','del','en','para','por','con','sin','y','o','a','al','es','esta','está','estan','están','como','cómo','ahora','mismo']);
    return norm(q).split(/\s+/).filter(t=>t.length>=2&&!stop.has(t));
  }
  function scoreText(hay,tokens){
    const n=norm(hay); if(!n)return 0;
    return tokens.reduce((sum,t)=>sum+(n.includes(t)?1:0),0);
  }
  function visibleSummary(){
    try{return window.__LDH_AI_GLOBAL_VISIBLE__?.()||{};}catch(_){return {};}
  }
  function homeSnapshot(){
    try{
      const snap=window.__LDH_INDEX_HOME_DATA_SNAPSHOT?.();
      if(snap&&typeof snap==='object')return snap;
    }catch(_){}
    const local=parseJson(readStore('ldh_work_orders_v1'),[]);
    const db=parseJson(readStore('ldh_db')||readStore('TallerFlowDB'),{});
    return {cloudReady:false,orders:Array.isArray(local)?local:[],notifications:[],miniAgenda:Array.isArray(db?.miniAgenda)?db.miniAgenda:[],updatedAt:0};
  }
  function compactOrderRows(userText){
    const snap=homeSnapshot();
    const tokens=tokensFor(userText);
    const q=norm(userText);
    const exactRef=otRefFromText(userText);
    const rows=(snap.orders||[]).map((o,index)=>{
      const flow=o?.flow&&typeof o.flow==='object'?o.flow:{};
      const row={
        ref:text(firstValue(o,['reference','referencia','ref'],'')),
        empresa:text(firstValue(o,['companyName','empresa','company','empresaReceptora'],'')),
        departamento:text(firstValue(o,['departmentName','departamento','department'],'')),
        prioridad:firstNumber(o,['priority','prioridad','orden']),
        cantidad:firstNumber(o,['quantity','cantidad','units','unidades']),
        entrada:text(firstValue(o,['entryDate','fechaEntrada','createdDate','createdAt'],'')),
        entrega:text(firstValue(o,['deliveryDate','fechaEntrega','execDate','fechaEjecucion'],'')),
        estado:text(firstValue(o,['manualStatus','stateOverride','statusLabel','estado','status'],'')),
        descripcion:text(firstValue(o,['description','descripcion','concept','concepto','work'],'')),
        material:text(firstValue(o,['material','materialName','materiales'],'')),
        aviso:text(firstValue(o,['notice','aviso','warning'],'')),
        FAB:firstNumber(flow,['fab','fabricacion'])||firstNumber(o,['fab','enFabricacion','fabricacion']),
        PINT:firstNumber(flow,['pintura','pint'])||firstNumber(o,['pintura','enPintura']),
        ALM:firstNumber(flow,['almacen','alm'])||firstNumber(o,['almacen','enAlmacen']),
        ENT:firstNumber(flow,['entregado','ent'])||firstNumber(o,['entregado','enEntregado'])
      };
      const hay=Object.values(row).join(' ');
      let score=scoreText(hay,tokens);
      if(exactRef&&norm(row.ref)===norm(exactRef))score+=100;
      const pending=String(o?.status||'pending')==='pending'&&!o?.archivedV2;
      if(/\bpint/.test(q)&&(row.PINT>0||norm(row.estado).includes('pint')))score+=20;
      if(/\bfabric/.test(q)&&(row.FAB>0||norm(row.estado).includes('fabric')))score+=20;
      if(/\balmacen|almacén/.test(q)&&(row.ALM>0||norm(row.estado).includes('almacen')))score+=20;
      if(/\bentreg/.test(q)&&(row.ENT>0||norm(row.estado).includes('entreg')))score+=20;
      return {row,score,index,pending};
    });
    const broad=/\b(orden|ordenes|trabajo|trabajos|ot|pendiente|prioridad|retras|hoy|manana|mañana|estado|fase|empresa|fabric|pint|almacen|almacén|entreg|material)\b/.test(q);
    if(!broad&&!exactRef)return {cloudReady:!!snap.cloudReady,total:(snap.orders||[]).length,rows:[]};
    let chosen=exactRef?rows.filter(x=>otRefFromText(x.row.ref)===exactRef):rows.filter(x=>x.score>0);
    if(!chosen.length&&broad&&!exactRef)chosen=rows.filter(x=>x.pending);
    chosen.sort((a,b)=>b.score-a.score||Number(a.row.prioridad||999)-Number(b.row.prioridad||999)||a.index-b.index);
    return {cloudReady:!!snap.cloudReady,total:(snap.orders||[]).length,rows:chosen.slice(0,28).map(x=>x.row)};
  }
  function collectPrefixedStore(prefix){
    const out={};
    const readOne=(storage)=>{
      try{
        for(let i=0;i<storage.length;i++){
          const key=storage.key(i);
          if(!key||!key.startsWith(prefix))continue;
          const ref=key.slice(prefix.length);
          if(!ref||Object.prototype.hasOwnProperty.call(out,ref))continue;
          const value=storage.getItem(key);
          if(value!==null&&value!==undefined)out[ref]=value;
        }
      }catch(_){}
    };
    try{readOne(localStorage);}catch(_){}
    try{readOne(sessionStorage);}catch(_){}
    return out;
  }
  function flowPackage(){
    let remote=null;
    try{
      if(window.__LDH_FABRICACION_REMOTE_PACKAGE&&typeof window.__LDH_FABRICACION_REMOTE_PACKAGE==='object'){
        remote=window.__LDH_FABRICACION_REMOTE_PACKAGE;
      }
    }catch(_){}

    // La IA global debe poder consultar el flujo aunque el usuario esté en otro módulo.
    // Si el paquete remoto del Index todavía no existe (o estamos en un módulo aislado),
    // usamos las mismas claves compartidas que leen Fabricación/Almacén/Preparación.
    const localDb=readStore('ldh_db')||readStore('TallerFlowDB')||'';
    const localPrepMeta=collectPrefixedStore('prep_meta_');
    const localPrepRecepcion=collectPrefixedStore('prep_recepcion_');

    if(remote){
      return {
        ...remote,
        ldh_db:remote.ldh_db||localDb,
        prepMeta:{...localPrepMeta,...(remote.prepMeta||{})},
        prepRecepcion:{...localPrepRecepcion,...(remote.prepRecepcion||{})}
      };
    }
    if(localDb||Object.keys(localPrepMeta).length||Object.keys(localPrepRecepcion).length){
      return {ldh_db:localDb||'{}',prepMeta:localPrepMeta,prepRecepcion:localPrepRecepcion,source:'ia_global_local_fallback'};
    }
    return null;
  }
  function compactFlowRows(userText){
    const pkg=flowPackage();
    if(!pkg)return {loaded:false,total:0,rows:[],summary:{pedidos_en_almacen:0,unidades_en_almacen:0,pedidos_con_entrega:0,unidades_entregadas:0,pedidos_en_fabricacion:0,unidades_en_fabricacion:0,pedidos_en_pintura:0,unidades_en_pintura:0}};
    const q=norm(userText),tokens=tokensFor(userText);
    const ldh=parseJson(pkg.ldh_db,{})||{};
    const items=new Map();
    // R29: Fabricación V20 utiliza phaseFlowV19 como flujo autoritativo.
    // La IA debe usar exactamente esa fuente, incluso en el Menú principal.
    const phaseEntries=new Map();
    const normalizeWorkRef=value=>{
      const raw=text(value).toUpperCase();
      const m=raw.match(/\bOT[\s_-]*(\d{6})[\s_-]*(\d{3})(?:[-_]([A-Z]{1,3}))?/);
      return m?'OT-'+m[1]+'-'+m[2]+(m[3]?'-'+m[3]:''):norm(raw);
    };
    Object.values(pkg.phaseFlowV19||{}).forEach(entry=>{
      if(!entry||typeof entry!=='object'||!entry.flow||typeof entry.flow!=='object')return;
      const ref=text(firstValue(entry,['workRef','ref','reference','displayRef'],''));
      if(ref)phaseEntries.set(normalizeWorkRef(ref),entry);
    });
    const overrides=parseJson(pkg.overrides,{})||{};
    const overrideByRef=new Map();
    Object.entries(overrides).forEach(([ref,value])=>{
      if(value&&typeof value==='object'&&value.flow&&typeof value.flow==='object'){
        overrideByRef.set(normalizeWorkRef(ref),value);
      }
    });
    ['deliveries','fabricacion','fab','trabajos'].forEach(k=>{
      (Array.isArray(ldh[k])?ldh[k]:[]).forEach(it=>{
        const ref=text(firstValue(it,['ref','referencia','jobRef','reference'],'')).trim();
        if(!ref)return;
        const key=normalizeWorkRef(ref);
        const current=items.get(key);
        const value=it||{};
        const rank=x=>{
          const f=x?.flow||{};
          return Math.max(0,Number(f.fab??f.fabricacion)||0)+Math.max(0,Number(f.pintura)||0)+Math.max(0,Number(f.almacen)||0)+Math.max(0,Number(f.entregado)||0);
        };
        if(!current||rank(value)>rank(current))items.set(key,value);
      });
    });
    // Una OT puede existir solo en el mapa de fases o en los overrides.
    phaseEntries.forEach((entry,key)=>{if(!items.has(key))items.set(key,{ref:entry.workRef||entry.ref||entry.reference,company:entry.company,concept:entry.concept});});
    overrideByRef.forEach((entry,key)=>{if(!items.has(key))items.set(key,{ref:key});});
    const prepMetaByRef=new Map();
    Object.entries(pkg.prepMeta||{}).forEach(([ref,raw])=>{
      const key=normalizeWorkRef(ref);
      prepMetaByRef.set(key,raw);
      if(!items.has(key))items.set(key,{ref});
    });
    const rows=[];
    items.forEach((it,key)=>{
      const phase=phaseEntries.get(key);
      const override=overrideByRef.get(key);
      const ref=text(firstValue(it,['ref','referencia','jobRef','reference'],'')||phase?.workRef||key);
      const meta=parseJson(prepMetaByRef.get(key),{})||{};
      if(meta.deleted||meta.eliminado||meta.eliminado_modulos||meta.archived)return;
      const flow=phase?.flow||override?.flow||((it.flow&&typeof it.flow==='object')?it.flow:((meta.flow&&typeof meta.flow==='object')?meta.flow:{}));
      // R28: las cantidades del flujo tienen prioridad INCLUIDOS LOS CEROS.
      // Los flags/fechas de Preparación son históricos, no ubicación actual.
      const hasQty=(o,keys)=>o&&typeof o==='object'&&keys.some(k=>o[k]!==undefined&&o[k]!==null&&o[k]!=='');
      const qty=(o,keys)=>{const key=keys.find(k=>o?.[k]!==undefined&&o[k]!==null&&o[k]!=='');return key===undefined?0:Math.max(0,Number(o[key])||0);};
      const hasFlow=hasQty(flow,['fab','fabricacion','pintura','pint','almacen','alm','entregado','ent']);
      const hasItemQty=hasQty(it,['fab','enFabricacion','fabricacion','pintura','enPintura','almacen','enAlmacen','entregado','enEntregado']);
      const src=hasFlow?flow:hasItemQty?it:meta;
      const FAB=qty(src,hasFlow?['fab','fabricacion']:['fab','enFabricacion','fabricacion']);
      const PINT=qty(src,['pintura','pint','enPintura']);
      const ALM=qty(src,['almacen','alm','enAlmacen']);
      const ENT=qty(src,['entregado','ent','enEntregado']);
      const flowKnown=hasFlow||hasItemQty;
      let fase=text(firstValue(it,['fase','estado','status'],firstValue(meta,['fase','estado','status'],'')));
      const nf=norm(fase);
      const flags=[];
      if(flowKnown){
        if(FAB>0)flags.push('FAB');
        if(PINT>0)flags.push('PINT');
        if(ALM>0)flags.push('ALM');
        if(ENT>0)flags.push('ENT');
        fase=flags.length?flags.map(x=>({FAB:'Fabricación',PINT:'Pintura',ALM:'Almacén',ENT:'Entregado'}[x])).join(' + '):'Sin unidades en fases activas';
      }else{
        // Un dato antiguo de Preparación no acredita dónde está la OT HOY.
        // Sin desglose FAB/PINT/ALM/ENT, no ofrecer ninguna fase como verificada.
        fase='Ubicación sin confirmar';
        flags.push('SIN FLUJO');
      }
      const recep=parseJson(pkg.prepRecepcion?.[ref],[]);
      let lineas=0,materialPendiente=0;
      if(Array.isArray(recep)){
        lineas=recep.length;
        recep.forEach(line=>{
          const ped=firstNumber(line,['pedida','qty_pedida','requested','qty','cantidad']);
          const rec=firstNumber(line,['recibida','qty_recibida','received']);
          if(ped>rec+1e-9)materialPendiente++;
        });
      }
      const row={
        ref,empresa:text(firstValue(it,['company','empresa','empresaReceptora'],firstValue(meta,['empresa','company','emp','empresaReceptora'],''))),
        concepto:text(firstValue(it,['concepto','concept','descripcion','description','name'],firstValue(meta,['concepto','concept','descripcion','description'],''))),
        fase:fase||flags.join('+'),pills:flags,FAB,PINT,ALM,ENT,flujo_verificado:flowKnown,fuente_flujo:phase?'phaseFlowV19':override?'overrides':hasFlow?'flujo_OT':hasItemQty?'cantidades_OT':'histórico_preparación',lineas_material:lineas,lineas_pendientes_recepcion:materialPendiente
      };
      const hay=Object.values(row).flat().join(' ');
      let score=scoreText(hay,tokens);
      if(/\bpint/.test(q)&&flags.includes('PINT'))score+=20;
      if(/\bfabric/.test(q)&&flags.includes('FAB'))score+=20;
      if(/\balmacen|almacén/.test(q)&&flags.includes('ALM'))score+=20;
      if(/\bentreg/.test(q)&&flags.includes('ENT'))score+=20;
      if(/\bprepar/.test(q)&&flags.includes('PREP'))score+=20;
      if(/esperando.*material/.test(q)&&flags.includes('ESPERANDO MATERIAL'))score+=20;
      const exact=(text(userText).match(/\bOT[-\s]?\d[\w-]*/i)||[])[0]||'';
      if(exact&&norm(ref)===norm(exact))score+=100;
      rows.push({row,score});
    });
    const summary={
      pedidos_en_almacen:rows.filter(x=>Number(x.row.ALM)>0).length,
      unidades_en_almacen:rows.reduce((a,x)=>a+Number(x.row.ALM||0),0),
      pedidos_con_entrega:rows.filter(x=>Number(x.row.ENT)>0).length,
      unidades_entregadas:rows.reduce((a,x)=>a+Number(x.row.ENT||0),0),
      pedidos_en_fabricacion:rows.filter(x=>Number(x.row.FAB)>0).length,
      unidades_en_fabricacion:rows.reduce((a,x)=>a+Number(x.row.FAB||0),0),
      pedidos_en_pintura:rows.filter(x=>Number(x.row.PINT)>0).length,
      unidades_en_pintura:rows.reduce((a,x)=>a+Number(x.row.PINT||0),0)
    };
    const signal=/\b(prepar|fabric|pint|almacen|almacén|entreg|fase|estado|esperando|material|orden|trabajo|ot)\b/.test(q)||/\bOT[-\s]?\d/i.test(text(userText));
    if(!signal)return {loaded:true,total:rows.length,rows:[],summary};
    let chosen=otRefFromText(userText)?rows.filter(x=>otRefFromText(x.row.ref)===otRefFromText(userText)):rows.filter(x=>x.score>0);
    if(!otRefFromText(userText)&&!chosen.length&&/\b(fabric|pint|almacen|almacén|entreg|prepar|esperando)\b/.test(q))chosen=rows.filter(x=>x.score>0||scoreText(x.row.pills.join(' '),tokens)>0);
    if(!otRefFromText(userText)&&!chosen.length&&/\b(orden|trabajo|estado|fase)\b/.test(q))chosen=rows;
    chosen.sort((a,b)=>b.score-a.score||String(a.row.ref).localeCompare(String(b.row.ref),'es'));
    return {loaded:true,total:rows.length,rows:chosen.slice(0,28).map(x=>x.row),summary};
  }
  function stockDb(){
    const raw=window.__LDH_INDEX_STOCK_REMOTE_RAW||readStore('ldh_v2_company_stock_v1');
    const db=parseJson(raw,{})||{};
    return {
      companies:Array.isArray(db.companies)?db.companies:[],materials:Array.isArray(db.materials)?db.materials:[],stock:Array.isArray(db.stock)?db.stock:[],
      reservations:Array.isArray(db.reservations)?db.reservations:[],assignments:Array.isArray(db.assignments)?db.assignments:[],updatedAt:db.updatedAt||''
    };
  }
  function activeStockUse(row){
    const s=norm(firstValue(row,['status','estado'],'activa'));
    const f=norm(firstValue(row,['phase','fase'],''));
    if(/cancel|anulad|elimin|devuelt|archiv/.test(s+' '+f))return false;
    return true;
  }
  function stockUseQty(row){return firstNumber(row,['qty','cantidad','units','unidades','barras','mmAllocated','lineMm','mmAssigned']);}
  function compactStockRows(userText){
    const q=norm(userText);
    const signal=/\b(stock|material|materiales|disponible|disponibles|libre|libres|fisico|físico|fisicos|físicos|reservado|reservados|ferreteria|ferretería|pintura|bote|botes|barra|barras|pletina|tubo|perfil|chapa|ral)\b/.test(q)||/\d+(?:[.,]\d+)?\s*x\s*\d+/i.test(text(userText));
    const db=stockDb();
    if(!signal)return {loaded:db.materials.length>0,total:db.stock.length,rows:[]};
    const tokens=tokensFor(userText);
    const companies=new Map((db.companies||[]).map(c=>[String(c.id),text(c.name||c.nombre||c.empresa||c.id)]));
    const mats=new Map((db.materials||[]).map(m=>[String(m.id||m.materialId),m]));
    const companyMention=[...companies.entries()].find(([id,name])=>q.includes(norm(name))||q.includes(norm(id)));
    const rows=(db.stock||[]).map((r,index)=>{
      const cid=String(firstValue(r,['companyId','empresaId','company','empresa'],'stock_comun'));
      const mid=String(firstValue(r,['materialId','matId','idMaterial'],firstValue(r,['id'],'')));
      const m=mats.get(mid)||{};
      const empresa=companies.get(cid)||text(firstValue(r,['companyName','empresa'],cid));
      const material=text(firstValue(m,['name','nombre','material'],firstValue(r,['name','materialName','material'],mid)));
      const familia=text(firstValue(m,['family','familia','category','categoria'],firstValue(r,['family','familia'],'')));
      const unidad=text(firstValue(m,['unit','unidad','units'],firstValue(r,['unit','unidad'],'')));
      const physical=firstNumber(r,['physical','qty','cantidad','stock','actual']);
      const same=(x)=>{
        const xc=String(firstValue(x,['companyId','empresaId','toCompanyId','destinationCompanyId'],'')).trim();
        const xm=String(firstValue(x,['materialId','matId','toMaterialId','idMaterial'],'')).trim();
        return activeStockUse(x)&&xc===cid&&xm===mid;
      };
      const reservedRaw=r.reserved!==undefined?num(r.reserved):(db.reservations||[]).filter(same).reduce((a,x)=>a+stockUseQty(x),0);
      const assignedRaw=r.assigned!==undefined?num(r.assigned):(db.assignments||[]).filter(same).reduce((a,x)=>a+stockUseQty(x),0);
      const freeRaw=r.free!==undefined?num(r.free):Math.max(0,physical-reservedRaw-assignedRaw);
      const exactitud=(r.free!==undefined||r.reserved!==undefined||r.assigned!==undefined)?'fila_stock':'derivado_de_stock_reservas_asignaciones';
      const row={empresa,material,familia,unidad,ubicacion:text(firstValue(r,['location','ubicacion'],'')),fisico:physical,reservado:reservedRaw,asignado:assignedRaw,libre:freeRaw,minimo:firstNumber(r,['min','minimum','minimo']),exactitud};
      let score=scoreText([empresa,material,familia,unidad].join(' '),tokens);
      if(companyMention&&cid===companyMention[0])score+=4;
      return {row,score,index};
    });
    let chosen=rows.filter(x=>x.score>0);
    if(!chosen.length&&companyMention)chosen=rows.filter(x=>x.row.empresa===companyMention[1]);
    chosen.sort((a,b)=>b.score-a.score||Number(b.row.libre)-Number(a.row.libre)||a.index-b.index);
    return {loaded:db.materials.length>0,total:db.stock.length,rows:chosen.slice(0,24).map(x=>x.row)};
  }
  function compactAgendaRows(userText){
    const q=norm(userText);
    const signal=/\b(agenda|tarea|tareas|hoy|manana|mañana|retras|recordatorio|operario|fecha|ejecucion|ejecución)\b/.test(q);
    const snap=homeSnapshot();
    if(!signal)return {total:(snap.miniAgenda||[]).length,rows:[]};
    const tokens=tokensFor(userText);
    const rows=(snap.miniAgenda||[]).filter(x=>x&&!x.done&&!x.finished&&!x.completed).map((x,index)=>{
      const row={fecha:text(firstValue(x,['exec','execDate','fechaEjecucion','dateExec','date'],'')),operario:text(firstValue(x,['op','operario','operator'],'')),descripcion:text(firstValue(x,['desc','descripcion','task','tarea'],'')),estado:text(firstValue(x,['estado','status'],''))};
      return {row,score:scoreText(Object.values(row).join(' '),tokens),index};
    });
    let chosen=rows.filter(x=>x.score>0); if(!chosen.length)chosen=rows;
    chosen.sort((a,b)=>b.score-a.score||String(a.row.fecha).localeCompare(String(b.row.fecha))||a.index-b.index);
    return {total:rows.length,rows:chosen.slice(0,20).map(x=>x.row)};
  }
  function realDataForQuery(userText){
    const home=homeSnapshot();
    const stock=compactStockRows(userText);
    const flow=compactFlowRows(userText);
    const orders=compactOrderRows(userText);
    const agenda=compactAgendaRows(userText);
    // R28: no ofrecer a la IA estados antiguos de Agenda si el flujo tiene
    // cantidades actuales para la misma referencia.
    const byRef=new Map(flow.rows.map(r=>[norm(r.ref),r]));
    orders.rows.forEach(o=>{
      const f=byRef.get(norm(o.ref));
      if(f&&Array.isArray(f.pills)&&f.pills.some(x=>['FAB','PINT','ALM','ENT'].includes(x))){
        o.estado=f.fase;o.FAB=f.FAB;o.PINT=f.PINT;o.ALM=f.ALM;o.ENT=f.ENT;
      }
    });
    return {
      timestamp:new Date().toISOString(),
      modo:'SOLO LECTURA',
      fuentes:{
        ordenes_trabajo:{nube:!!home.cloudReady,total:orders.total},
        preparacion_fabricacion:{cargado:!!flow.loaded,total:flow.total},
        stock:{cargado:!!stock.loaded,total:stock.total},
        agenda:{total:agenda.total}
      },
      ordenes_reales:orders.rows,
      resumen_flujo_real:flow.summary||{},
      flujo_real:flow.rows,
      stock_candidatos_reales:stock.rows,
      agenda_real:agenda.rows,
      visible:visibleSummary(),
      nota:'Instantánea real tomada justo antes de esta consulta a partir de las cachés que el Index ya mantiene desde Firebase/local. No se hace ninguna escritura ni una segunda llamada de razonamiento.'
    };
  }
  function groqRetryDelayMs(message){
    const raw=text(message);
    const patterns=[
      /(?:try again in|retry(?: after| in)?|espera(?: unos)?|reintenta(?: en)?)[^0-9]{0,18}([0-9]+(?:[.,][0-9]+)?)\s*(ms|milliseconds?|s|sec|secs|seconds?|seg|segs|segundos?|m|min|mins|minutes?|minutos?)/i,
      /([0-9]+(?:[.,][0-9]+)?)\s*(ms|milliseconds?|s|sec|secs|seconds?|seg|segs|segundos?|m|min|mins|minutes?|minutos?)[^0-9]{0,18}(?:retry|try again|reintenta|espera)/i
    ];
    for(const re of patterns){
      const m=raw.match(re); if(!m)continue;
      const value=Number(String(m[1]).replace(',','.')); if(!Number.isFinite(value)||value<0)continue;
      const unit=String(m[2]||'s').toLowerCase(); let ms=value*1000;
      if(unit.startsWith('ms')||unit.startsWith('mill'))ms=value; else if(unit==='m'||unit.startsWith('min'))ms=value*60000;
      return Math.max(500,Math.min(120000,Math.round(ms)));
    }
    return 3500;
  }
  function groqRateSummary(details,msg){
    const rl=details?.rateLimit||{}; const parts=[];
    if(rl.remainingTokens||rl.limitTokens)parts.push('tokens '+(rl.remainingTokens||'?')+' / '+(rl.limitTokens||'?'));
    if(rl.remainingRequests||rl.limitRequests)parts.push('peticiones '+(rl.remainingRequests||'?')+' / '+(rl.limitRequests||'?'));
    if(rl.resetTokens)parts.push('reinicio tokens '+rl.resetTokens);
    if(rl.resetRequests)parts.push('reinicio peticiones '+rl.resetRequests);
    if(rl.retryAfter)parts.push('Retry-After '+rl.retryAfter+'s');
    return {provider:text(details?.providerMessage||msg),parts};
  }
  // R36: catálogo de conocimiento operativo, SOLO LECTURA y sin ejecutar operaciones.
  // Reglas cotejadas con modulos/calculo.html, stock.html, fabricacion.html y nesting_chapas.html.
  // Preparación operativa NO verificada en el repositorio (archivo devuelto vacío):
  // sus detalles quedan como pendientes de confirmación; nunca afirmar botones concretos.
  const OPERATION_CATALOG_R36=[
    {id:'ot_agenda',match:/\b(agenda|crear ot|nueva ot|planific|trabajo|orden de trabajo)/,data:[
      'Agenda diaria: gestionar órdenes y planificación; la Agenda no es simplemente un listado pasivo.',
      'La ubicación de una OT no se determina por un estado antiguo de Agenda: consultar las fuentes actuales del flujo.',
      'FUENTE: módulo Agenda y flujo IA; detalles de controles de Agenda no auditados en esta revisión.'
    ]},
    {id:'calculo',match:/\b(calcul|configur|concepto|receta|despiece|partida|barra|milimetr)/,data:[
      'Cálculo utiliza conceptos y partidas. Las recetas de Configuración pueden aportar milímetros totales por unidad; para algunos cálculos de corte hace falta despiece individual por línea y partida (ejemplo 2500x2, 1800x3).',
      'Cálculo contempla partidas compuestas y crea fichas reales de Preparación sin adjudicar ni recibir por segunda vez material; recepciones y cortes se gobiernan por el libro físico común.',
      'En partidas con pintura se exige RAL antes de enviar a Preparación; el RAL no depende de la existencia de pintura en Stock.',
      'FUENTE: modulos/calculo.html: lógica despiece, RAL y partidas compuestas.'
    ]},
    {id:'stock',match:/\b(stock|material|pletina|fisico|reservad|libre|adjudic|disponib|existencia)/,data:[
      'Distinguir físico, reservado, asignado y libre. No imponer siempre Libre=Físico-Reservado: el cómputo puede incluir asignaciones; usar los campos calculados por Stock y evitar dobles descuentos.',
      'Existen materiales de stock común con tratamientos especiales (por ejemplo pletinas); no tratar todas las líneas como barras ni todas las cantidades como milímetros.',
      'El dato de stock histórico o no sincronizado no acredita disponibilidad actual. Antes de informar, comprobar fuente y actualización.',
      'FUENTE: modulos/stock.html y cálculos compactos actuales de la IA.'
    ]},
    {id:'prestamos',match:/\b(prestam|donante|deudor|devoluc|otra empresa|regulariz)/,data:[
      'Los préstamos entre empresas se registran como asignación/deuda y no necesariamente como salida física del prestamista.',
      'En una devolución, cerrar asignación puede restaurar libre; solo incorporar entrada al prestamista si hubo salida física previa del mismo préstamo. Evitar duplicaciones.',
      'Préstamos entre OT y señalización de donante/deudor: capacidad del flujo operativo, pero validar su estado real antes de atribuir movimientos.',
      'FUENTE: modulos/stock.html: devolución de préstamos y conciliación.'
    ]},
    {id:'fabricacion',match:/\b(fabric|cabina|pintura|almacen|entreg|fase|fab|pint|alm|ent)/,data:[
      'Las fases FAB, PINT, ALM y ENT expresan cantidades; una OT puede tener unidades en varias fases al mismo tiempo.',
      'No asignar fase a una OT cuando las cantidades sean cero o el flujo no esté verificado; cero no prueba que esté en ninguna fase concreta.',
      'Fabricación contempla partidas compuestas independientes; no confundir referencias visibles con la referencia técnica.',
      'FUENTE: modulos/fabricacion.html y lector de fases vigente.'
    ]},
    {id:'nesting',match:/\b(nesting|chapa|cizalla|laser|laser cnc|retal|formato|optimiza|aprovechamiento)/,data:[
      'Nesting de Chapas es módulo independiente desde el Index; NO existe una casilla «Usa Nesting de Chapas» confirmada en Cálculo.',
      'Nesting ofrece formatos de chapa y procesos Cizalla/guillotina o Láser; calcula distribución geométrica, chapas utilizadas y prepara documentación de corte.',
      'El nesting de cizalla NO garantiza una secuencia real guillotinada; verificar factibilidad, topes, pisadores y seguridad antes de fabricar.',
      'La biblioteca de Nesting está separada; no escribe automáticamente sobre Stock, Agenda ni Preparación.',
      'La integración bidireccional Cálculo-Nesting-Preparación es una MEJORA FUTURA, no una función actual.',
      'FUENTE: modulos/nesting_chapas.html e index.html.'
    ]},
    {id:'preparacion',match:/\b(preparaci|recepcion|recibid|compra conjunta|adjudic|pendiente|partida)/,data:[
      'Preparación agrupa las necesidades de material y coordina recepciones y adjudicaciones; distinguir recepcionar un material de asignarlo desde Stock común.',
      'No inventar nombres de botones ni garantizar comportamiento actual: modulos/preparacion_pedidos.html no devolvió código al consultarlo; se requiere comprobar la operativa real.',
      'Evitar reservas, consumos o recepciones duplicadas entre partidas.',
      'FUENTE: modulos/calculo.html, stock.html; detalle de Preparación pendiente de verificación.'
    ]}
  ];
  function operationCatalogForQuery(userText){
    const q=norm(userText);
    const explanatory=/\b(explica|explicame|recorrido|flujo completo|proceso completo|como funciona|organiza|todo el programa)/.test(q);
    const selected=OPERATION_CATALOG_R36.filter(e=>e.match.test(q));
    // Una visión completa necesita el conjunto de reglas, no solo un nombre de módulo.
    const records=explanatory&&/\b(ot|orden de trabajo|gestion taller|recorrido|todo el programa)/.test(q)?OPERATION_CATALOG_R36:selected;
    return records.slice(0,7).map(e=>e.id+': '+e.data.join(' ')).join('\n').slice(0,5800);
  }
  window.LDH_AI_CATALOGO_R36={version:'R36',readOnly:true,list:()=>OPERATION_CATALOG_R36.map(x=>x.id),query:operationCatalogForQuery};
  // R37: contrato de capacidades declaradas por cada módulo.
  // El registro SOLO describe funciones: no contiene ejecutores ni permite escrituras.
  const AI_CAPABILITY_STATUSES=['verificada','pendiente','desactualizada','declarada'];
  const AI_CAPABILITY_MODULES=new Map();
  const AI_CAPABILITY_MAX_PER_MODULE=40;
  function registerAiModuleCapabilities(manifest){
    if(!manifest||typeof manifest!=='object')return {ok:false,error:'Manifest inválido'};
    const moduleId=String(manifest.moduleId||'').trim().toLowerCase();
    const version=String(manifest.version||'').trim();
    if(!/^[a-z][a-z0-9_-]{1,48}$/.test(moduleId)||!version||version.length>80)return {ok:false,error:'Módulo o versión inválidos'};
    if(!Array.isArray(manifest.operations)||manifest.operations.length>AI_CAPABILITY_MAX_PER_MODULE)return {ok:false,error:'Lista de operaciones inválida'};
    const operations=[];
    for(const x of manifest.operations){
      if(!x||typeof x!=='object')return {ok:false,error:'Operación inválida'};
      const id=String(x.id||'').trim().toLowerCase(),label=String(x.label||'').trim(),status=String(x.status||'pendiente');
      const detail=String(x.detail||'').trim(),mode=String(x.mode||'consulta');
      if(!/^[a-z][a-z0-9_-]{1,64}$/.test(id)||label.length<3||label.length>100||
        detail.length>300||!AI_CAPABILITY_STATUSES.includes(status)||!['consulta','escritura'].includes(mode))
        return {ok:false,error:'Metadatos inválidos'};
      if(operations.some(o=>o.id===id))return {ok:false,error:'Operación duplicada'};
      operations.push(Object.freeze({id,label,detail,status,mode}));
    }
    AI_CAPABILITY_MODULES.set(moduleId,Object.freeze({
      moduleId,version,registeredAt:Date.now(),operations:Object.freeze(operations)
    }));
    return {ok:true,moduleId,operations:operations.length};
  }
  function aiCapabilitySnapshot(){
    return Array.from(AI_CAPABILITY_MODULES.values()).map(m=>({
      moduleId:m.moduleId,version:m.version,
      operations:m.operations.map(o=>({id:o.id,label:o.label,status:o.status,mode:o.mode,detail:o.detail}))
    }));
  }
  function aiCapabilitiesForQuery(userText){
    const q=norm(userText),out=[];
    for(const m of AI_CAPABILITY_MODULES.values()){
      const candidates=m.operations.filter(o=>{
        const words=norm(o.label+' '+o.id+' '+o.detail).split(/[^a-z0-9]+/).filter(w=>w.length>=5);
        return q.includes(m.moduleId.replace(/_/g,' '))||words.some(w=>q.includes(w));
      });
      for(const o of candidates.slice(0,6)){
        out.push(m.moduleId+' v'+m.version+' / '+o.label+': '+o.status+'; '+o.mode+
          (o.detail?'; '+o.detail:'')+
          (o.mode==='escritura'?'; SIN permiso de ejecución desde IA':''));
      }
    }
    return out.slice(0,12).join('\n').slice(0,2400);
  }
  // Las nuevas funciones anunciadas NO se anuncian como disponibles.
  registerAiModuleCapabilities({
    moduleId:'fabricacion_personal',version:'pendiente_de_integracion',
    operations:[
      {id:'consultar_asignaciones',label:'Consultar operarios asignados a una OT',status:'pendiente',mode:'consulta',detail:'Requiere integrar la fuente real de asignaciones de Fabricación'},
      {id:'consultar_horas',label:'Consultar horas de fabricación por OT y operario',status:'pendiente',mode:'consulta',detail:'Requiere integrar registros de tiempos verificables'},
      {id:'consultar_historial',label:'Consultar historial de cambios y tiempos',status:'pendiente',mode:'consulta',detail:'Sin inventar datos o registros'},
      {id:'asignar_operarios',label:'Asignar operarios a una OT',status:'pendiente',mode:'escritura',detail:'Necesita validador de OT, identidad de operarios, permisos y confirmación'},
      {id:'reasignar_operarios',label:'Cambiar operarios de una OT',status:'pendiente',mode:'escritura',detail:'Conservar histórico de responsables y tiempos previos'},
      {id:'registrar_horas',label:'Registrar horas de fabricación',status:'pendiente',mode:'escritura',detail:'Evitar intervalos solapados y registrar autoría'},
      {id:'corregir_horas',label:'Corregir registro horario',status:'pendiente',mode:'escritura',detail:'Requiere motivo, permiso e historial inmutable de corrección'}
    ]
  });
  window.LDH_AI_CAPACIDADES_R37=Object.freeze({
    version:'R37',readOnly:true,
    register:registerAiModuleCapabilities,
    list:aiCapabilitySnapshot
  });
  // R38: respuesta determinista a consultas sobre capacidades futuras, sin llamadas ni cambios.
  function exactCapabilityStatusAnswer(userText){
    const q=norm(userText);
    const factory=/\b(fabric|operari|personal|horas|tiempo|fichaj|asignacion|asignar|reasignar)/.test(q);
    const status=/\b(puedes|puede|capacidades|funciones|disponibles|pendientes|integrad|registrar|asignar|consultar|control de horas|historial)/.test(q);
    if(!factory||!status)return null;
    // No interceptar peticiones reales de consulta de datos u órdenes de escritura.
    if(/\b(ot[- ]?\d|ot-\d|cuantas horas llevo|horas de la ot|asigna a|cambia a|registra \d)/.test(q))return null;
    const m=AI_CAPABILITY_MODULES.get('fabricacion_personal');
    if(!m)return null;
    const read=m.operations.filter(o=>o.mode==='consulta');
    const write=m.operations.filter(o=>o.mode==='escritura');
    const fmt=arr=>arr.map(o=>'- '+o.label+' — **'+o.status+'**').join('\n');
    return [
      '**Control de operarios y horas de Fabricación**',
      'Estas funciones están **registradas como pendientes de integración**. No puedo consultar registros horarios reales ni modificar asignaciones todavía.',
      '**Consultas previstas:**',fmt(read),
      '**Operaciones de modificación previstas:**',fmt(write),
      'El catálogo de capacidades describe funciones registradas, no ejecutores. Para activarlas hay que integrar el módulo real, comprobar sus datos y validar permisos e historial. **No se ha ejecutado ninguna operación.**'
    ].join('\n\n');
  }

  // R39. Detector limitado a metadatos de versión que declaran los módulos.
  // No lee GitHub en el navegador, no escanea código ni modifica Firestore.
  // La ausencia de cambios de metadatos NO prueba que el módulo no haya cambiado.
  const AI_MODULE_REVISION_KEY='ldh_ai_modules_revision_r39';
  const AI_MODULE_CHANGE_LIMIT=20;
  function aiModuleStamp(){
    const mod=currentModule();
    const metas=Array.from(document.querySelectorAll('meta[name]'))
      .filter(m=>{const name=String(m.getAttribute('name')||'').toLowerCase();return name.startsWith('ldh-') && name!=='ldh-ai-module';})
      .map(m=>String(m.getAttribute('name')||'')+'='+String(m.getAttribute('content')||''))
      .sort().slice(0,45);
    return {id:mod.id,stamp:metas.join('|').slice(0,3000),metaCount:metas.length};
  }
  function aiModuleChangeCheck(){
    const now=aiModuleStamp();
    if(!now.id||now.id==='desconocido'||!now.stamp)return {status:'sin_marcador',moduleId:now.id};
    let store={};
    try{const value=JSON.parse(localStorage.getItem(AI_MODULE_REVISION_KEY)||'{}');if(value&&typeof value==='object'&&!Array.isArray(value))store=value;}catch(_){}
    const old=store[now.id];
    const changed=!!(old&&typeof old.stamp==='string'&&old.stamp!==now.stamp);
    const change={status:changed?'cambio_detectado':old?'sin_cambios_en_marcadores':'primera_revision',moduleId:now.id,hasMarkers:true};
    // Nunca certificar funciones ni actualizarlas a "verificada" por un cambio de metadatos.
    if(changed){
      change.notice='Cambió el identificador del módulo. Hay que revisar sus operaciones antes de darlas por verificadas.';
    }
    if(!old||changed){
      store[now.id]={stamp:now.stamp,reviewRequired:changed,
        recordedAt:new Date().toISOString()};
      try{localStorage.setItem(AI_MODULE_REVISION_KEY,JSON.stringify(store));}catch(_){}
    }
    if(old?.reviewRequired)change.reviewRequired=true;
    if(changed)change.reviewRequired=true;
    return change;
  }
  const AI_MODULE_CHANGE_R39=aiModuleChangeCheck();
  function moduleChangeStatusForQuery(userText){
    const q=norm(userText);
    if(!/(actualiz|version|cambi|modulo nuevo|funcion nueva|novedad|revision|capacidad)/.test(q))return '';
    const status=AI_MODULE_CHANGE_R39;
    if(status.status==='sin_marcador')return 'Detector R39: este módulo no publica marcador de versión verificable. No afirmar que está actualizado.';
    if(status.reviewRequired)return 'Detector R39: marcador del módulo '+status.moduleId+' modificado; revisión de capacidades pendiente. No garantizar que sus controles o funciones estén actualizados.';
    if(status.status==='primera_revision')return 'Detector R39: primera lectura de marcador del módulo '+status.moduleId+'. No implica que sus funciones hayan sido verificadas.';
    return 'Detector R39: sin cambios de marcador observados en este navegador para '+status.moduleId+'. Esto NO verifica el código ni descubre nuevas operaciones automáticamente.';
  }
  window.LDH_AI_CAMBIOS_R39=Object.freeze({version:'R39',readOnly:true,
    status:()=>Object.assign({},AI_MODULE_CHANGE_R39),
    check:aiModuleChangeCheck
  });
  // R40: catálogo de módulos visible en todas las rutas del asistente.
  // Las rutas descubiertas no prueban que una operación funcione.
  function aiModuleInventoryForQuery(userText){
    const q=norm(userText);
    if(!/(modul|funcion|capacidad|novedad|nuevo|actualiz|version|que puedes hacer|disponible)/.test(q))return '';
    const known=MODULES.filter(m=>m&&m.id&&m.path).map(m=>({
      id:m.id,nombre:m.label,ruta:m.path,
      capacidadesRegistradas:AI_CAPABILITY_MODULES.has(m.id)
    }));
    const extra=aiCapabilitySnapshot().filter(m=>!known.some(k=>k.id===m.moduleId))
      .map(m=>({id:m.moduleId,nombre:m.moduleId,ruta:null,capacidadesRegistradas:true}));
    return JSON.stringify({version:'R40',modulos:known.concat(extra),
      advertencia:'Inventario de rutas y declaraciones; no certifica funciones ni versiones del código.'}).slice(0,4500);
  }
  window.LDH_AI_INVENTARIO_R40=Object.freeze({
    version:'R40',readOnly:true,list:()=>MODULES.filter(m=>m&&m.id).map(m=>({id:m.id,nombre:m.label,ruta:m.path})),
    capabilities:aiCapabilitySnapshot
  });

  // R41: manifiesto del mismo origen. Solo describe capacidades; jamás ejecuta acciones.
  const AI_R41_URL=new URL('ia_capacidades_r43.json',appRootUrl());
  let aiR41State={status:'sin_cargar',version:'',changed:false,error:''};
  const AI_R41_REGISTERED=new Set();
  async function refreshAiCapabilitiesR41(){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),4000);
    try{
      const res=await fetch(AI_R41_URL.href,{cache:'no-store',signal:controller.signal});
      if(!res.ok)throw Error('HTTP '+res.status);
      const manifest=await res.json();
      if(manifest?.schemaVersion!==1||typeof manifest.catalogVersion!=='string'||!Array.isArray(manifest.modules)||manifest.modules.length>25)throw Error('Formato inválido');
      const normalized=manifest.modules.map(m=>({
        moduleId:m.moduleId,version:m.version,
        operations:Array.isArray(m.operations)?m.operations.map(o=>({
          id:o.id,label:o.label,detail:o.detail,mode:o.mode,
          status:o.status==='pendiente'?'pendiente':'declarada'
        })):null
      }));
      // Validar todo antes de registrar, para no aceptar catálogos parciales.
      for(const m of normalized){
        if(!/^[a-z][a-z0-9_-]{1,48}$/.test(String(m.moduleId||''))||
           !m.version||String(m.version).length>80||
           !Array.isArray(m.operations)||m.operations.length>40||
           m.operations.some(o=>!/^[a-z][a-z0-9_-]{1,64}$/.test(String(o.id||''))||
             String(o.label||'').length<3||String(o.label||'').length>100||
             String(o.detail||'').length>300||
             !['consulta','escritura'].includes(o.mode))||
           new Set(m.operations.map(o=>o.id)).size!==m.operations.length)throw Error('Operaciones inválidas');
      }
      const oldIds=new Set(AI_R41_REGISTERED);
      for(const id of oldIds){AI_CAPABILITY_MODULES.delete(id);AI_R41_REGISTERED.delete(id);}
      for(const m of normalized){
        const out=registerAiModuleCapabilities(m);
        if(!out.ok)throw Error(out.error);
        AI_R41_REGISTERED.add(m.moduleId);
      }
      const key='ldh_ai_r41_manifest_snapshot',serialized=JSON.stringify(normalized);
      let before='';
      try{before=localStorage.getItem(key)||'';localStorage.setItem(key,serialized);}catch(_){}
      aiR41State={status:'cargado',version:manifest.catalogVersion,changed:!!before&&before!==serialized,error:''};
    }catch(err){
      aiR41State={...aiR41State,status:aiR41State.version?'sin_actualizar':'no_disponible',error:String(err?.message||err).slice(0,120)};
    }finally{clearTimeout(timeout);}
    return aiR41State;
  }
  function exactCatalogAnswerR41(userText){
    const q=norm(userText);
    if(!/(funcionalidad|funciones|capacidades|catalogo)/.test(q)||
       !/(registrad|tienes|conoces|lista|enumera|catalogo|que funciones|que funcionalidades)/.test(q))return null;
    const all=aiCapabilitySnapshot().filter(m=>m.operations.length);
    let focus=all.find(m=>q.includes(m.moduleId.replace(/_/g,' '))||
      (m.moduleId==='preparacion'&&q.includes('preparac'))||
      (m.moduleId==='fabricacion'&&q.includes('fabricac'))||
      (m.moduleId==='nesting_chapas'&&/(nesting|chapa)/.test(q))||
      (m.moduleId==='agenda'&&q.includes('agenda'))||
      (m.moduleId==='stock'&&q.includes('stock')));
    const rows=focus?[focus]:all;
    const details=rows.map(m=>'**'+(MODULES.find(x=>x.id===m.moduleId)?.label||m.moduleId)+'** ('+m.version+')\n'+
      m.operations.map(o=>'- '+o.label+' — **'+o.status+'** · '+(o.mode==='escritura'?'IA sin permiso de escritura':'consulta declarada')).join('\n')).join('\n\n');
    const note=aiR41State.status==='cargado'?
      'Catálogo '+aiR41State.version+(aiR41State.changed?' · **se ha detectado un cambio que requiere revisión**':'')+'.':
      'Catálogo remoto '+aiR41State.status+'. No se puede garantizar información actualizada.';
    return '**Funcionalidades registradas · R43**\n\n'+note+'\n\n'+
      (details||'No hay funcionalidades registradas para esta consulta.')+
      '\n\n«Declarada» no significa verificada. Las nuevas funciones deben publicarse en ia_capacidades_r43.json. No hay inspección automática del código ni ejecución de modificaciones.';
  }
  window.LDH_AI_CATALOGO_R41=Object.freeze({version:'R41',readOnly:true,
    status:()=>({...aiR41State}),list:aiCapabilitySnapshot,refresh:refreshAiCapabilitiesR41});
  refreshAiCapabilitiesR41().catch(()=>{});

  function systemPrompt(userText){
    // R48: el catálogo es común; no condicionar conocimiento al módulo abierto.
    const route=intentOf(userText);
    if(route.ref){
      const order=compactOrderRows(route.ref),flow=compactFlowRows(route.ref);
      const orderRow=order.rows.find(r=>otRefFromText(r.ref)===route.ref)||null;
      const flowRow=flow.rows.find(r=>otRefFromText(r.ref)===route.ref)||null;
      return [
        'Eres el asistente y formador global de Gestión Taller para operarios sin experiencia. Responde en español natural y sencillo, explica los pasos con claridad, no muestres estructuras técnicas salvo que te las pidan.',
        'MODO SOLO LECTURA. Nunca afirmes ejecutar cambios.',
        'INTENCION='+JSON.stringify(route),
        'FUENTES='+JSON.stringify({ordenes_cargadas:order.cloudReady,flujo_cargado:flow.loaded}),
        'OT_CONSULTADA='+JSON.stringify({orden:orderRow,flujo:flowRow}),
        'CAPACIDADES_MODULARES='+aiCapabilitiesForQuery(userText),
        'INVENTARIO_MODULOS='+aiModuleInventoryForQuery(userText),
      'REVISION_MODULO='+moduleChangeStatusForQuery(userText),
        'No atribuyas una ubicación a una OT cuando no haya una fase verificada con unidades positivas.',
        'Si el flujo está a cero o no está verificado, di que la ubicación no se puede confirmar con estos datos. No deduzcas Preparación ni otra fase por histórico.',
        'Si no hay datos de esa OT, no afirmes que no existe en la nube.'
      ].join('\n');
    }
    // R33: interpretar intención antes de pedir datos. Nunca transmitir el JSON global.
    const q=norm(userText);
    const mod=window.__LDH_AI_GLOBAL_MODULE__?.()||{id:'desconocido',label:'Gestión Taller'};
    const modules=window.__LDH_AI_GLOBAL_MODULE_LIST__?.()||'';
    const explanatory=/\b(explica|explicame|describe|como organiz|como funciona|que es|para que sirve|guia|procedimiento|flujo de trabajo)\b/.test(q);
    const needsLive=/\b(cuanto|cuantos|cuantas|cantidad|total|lista|listar|muestra|hay|tengo|quedan|pendientes|faltan|disponible|reservad|fisico|libre|stock real|ahora mismo|actualmente|hoy|retrasad)\b/.test(q);
    // Describir el circuito del taller NO requiere consultar ninguna OT ni Stock.
    if(explanatory&&!needsLive){
      return [
        'Eres el asistente global y formador de Gestión Taller. Habla de manera natural, sencilla y práctica. Enseña también a personal sin formación en el programa, paso a paso.',
        'MODO SOLO LECTURA: no ejecutes acciones ni afirmes que has cambiado datos.',
        'La consulta solicita una explicación o planificación, NO datos actuales.',
        'MÓDULO ACTUAL: '+mod.label+'.',
        'REGISTRO_MODULOS='+modules,
        'Flujo orientativo: Agenda OT -> cálculo/configuración -> Preparación y Stock -> Fabricación -> Cabina si hay pintura -> Almacén -> Entregas.',
        'Nesting de Chapas: optimización de planos, piezas, formatos y cortes; solo si el trabajo usa chapa.',
        'Describe acciones posibles como instrucciones, no afirmes que se hayan ejecutado.',
        'No inventes información de órdenes ni stock.',
        'REGLAS_OPERATIVAS_CONFIRMADAS='+operationCatalogForQuery(userText),
      'CAPACIDADES_MODULARES='+aiCapabilitiesForQuery(userText),
      'INVENTARIO_MODULOS='+aiModuleInventoryForQuery(userText),
      'REVISION_MODULO='+moduleChangeStatusForQuery(userText),
        'CAPACIDADES_MODULARES='+aiCapabilitiesForQuery(userText),
        'INVENTARIO_MODULOS='+aiModuleInventoryForQuery(userText),
        'REVISION_MODULO='+moduleChangeStatusForQuery(userText),
        'No inventes botones o casillas. NO existe una opción confirmada «Usa Nesting de Chapas» en Cálculo.',
        'Para usar Nesting de Chapas, abre el módulo independiente desde el menú. La integración Cálculo-Nesting-Preparación es FUTURA.'
      ].join('\n');
    }
    const live=realDataForQuery(userText);
    // Selección de campos y filas: el modelo recibe resultados, no bases completas.
    const pickRows=(rows,keys,count)=>Array.isArray(rows)?rows.slice(0,count).map(row=>{
      const obj={};for(const k of keys){if(row?.[k]!==undefined)obj[k]=row[k]}return obj;
    }):[];
    const data={
      fuentes:live.fuentes,
      resumen_flujo:live.resumen_flujo_real,
      ordenes:pickRows(live.ordenes_reales,['ref','empresa','estado','cantidad','FAB','PINT','ALM','ENT'],8),
      flujo:pickRows(live.flujo_real,['ref','empresa','fase','FAB','PINT','ALM','ENT','flujo_verificado','fuente_flujo'],8),
      stock:pickRows(live.stock_candidatos_reales,['empresa','material','unidad','fisico','reservado','libre','exactitud'],8),
      agenda:pickRows(live.agenda_real,['fecha','operario','descripcion','estado'],6)
    };
    // Evitar una lista de botones o un contexto DOM extenso.
    const extra=window.__LDH_AI_GLOBAL_CONTEXT__?.(userText)||null;
    const context=extra&&typeof extra==='object'?{
      modulo:text(extra.modulo||mod.label).slice(0,80),
      apartado:text(extra.apartadoActual||'').slice(0,80),
      empresa:text(extra.empresaActiva?.nombre||'').slice(0,80)
    }:null;
    const shortData=JSON.stringify(data);
    return [
      'Eres el asistente global de Gestión Taller y ayudas a trabajadores nuevos. Responde de forma natural y clara, sin jerga de programación.',
      'Solo lectura: jamás afirmes que has escrito o modificado datos.',
      'No inventes información; los datos son instantáneas que pueden no estar sincronizadas.',
      'REGLAS_OPERATIVAS_CONFIRMADAS='+operationCatalogForQuery(userText),
      'Si los resultados no cubren lo preguntado, indica la limitación y no deduzcas valores.',
      'Los contadores FAB/PINT/ALM/ENT en cero NO prueban que la OT esté fuera de Preparación.',
      'MÓDULO='+mod.label,
      'INTENCION='+JSON.stringify(intentOf(userText)),
      'CONTEXTO='+JSON.stringify(context),
      'RESULTADOS='+shortData,
      'CAPACIDADES_MODULARES='+aiCapabilitiesForQuery(userText),
      'INVENTARIO_MODULOS='+aiModuleInventoryForQuery(userText),
      'REVISION_MODULO='+moduleChangeStatusForQuery(userText),
      'Responde usando solo las filas disponibles; pide una consulta más precisa cuando haya muchos resultados.',
      'REGLAS_OPERATIVAS_CONFIRMADAS='+operationCatalogForQuery(userText),
      'No inventes controles. Nesting es módulo independiente, no casilla confirmada de Cálculo.',
      'La integración Cálculo-Nesting-Preparación aún no está desarrollada.'
    ].join('\n');
  }
  function compactHistory(){
    // Igual que Informativa: dos intercambios recientes son suficientes y reducen tokens.
    return state.history.slice(-4);
  }
  const LOCAL_FACTS_FIRST = window.LDH_AI_GLOBAL_LOCAL_FACTS_FIRST !== false;
  // R19: explicación/guía básica local universal + lectura correcta de botones_visibles.
  function needsCentralReasoning(userText){
    const q=norm(userText);
    if(!q)return false;
    if(/\b(por que|porque|como funciona|paso a paso|que harias)\b/.test(q))return true;
    if(/\b(mejor|peor|riesgo|causa|motivo|formula)\b/.test(q))return true;
    return /\b(explic|analiz|razon|recomend|aconsej|convien|compar|opin|sugier|suger|interpret|estrateg|deberi|podri)[a-z0-9_-]*\b/.test(q);
  }
  function mdSafe(v){return text(v).replace(/\|/g,'/').replace(/\r?\n/g,' ').trim();}
  function fmtLocal(n){return Number(n||0).toLocaleString('es-ES',{maximumFractionDigits:2});}
  function ferreteriaStoreSnapshot(section){
    const raw=readStore('ldh_v2_ferreteria_stock_v1');
    const db=parseJson(raw,null);
    if(!db||!Array.isArray(db.materials)||!Array.isArray(db.stock)||!Array.isArray(db.movements))return null;
    const want=section==='prefabricados'?'prefabricados':'ferreteria';
    const mats=new Map((db.materials||[]).map(m=>[String(m?.id||m?.materialId||''),m]));
    const rows=(db.stock||[]).map(s=>{
      const mid=String(s?.materialId||s?.matId||'');
      const m=mats.get(mid);
      if(!m)return null;
      const mt=norm(m.type||'');
      if(want==='prefabricados'){if(mt!=='prefabricados')return null;}
      else if(mt&&mt!=='ferreteria')return null;
      let fisico=0;
      (db.movements||[]).forEach(mv=>{
        if(String(mv?.materialId||mv?.matId||'')!==mid)return;
        const t=norm(mv?.type||mv?.tipo||'entrada');
        const q=num(mv?.qty??mv?.cantidad);
        if(['salida','ajuste neg','out','consumo','salida preparacion'].includes(t))fisico-=q;
        else fisico+=q;
      });
      const minimo=num(s?.min??s?.minimum??s?.minimo);
      return {material:text(m.name||m.nombre||mid),familia:text(m.family||m.familia||m.grp),unidad:text(m.unit||m.unidad||'ud'),ubicacion:text(s.location||s.ubicacion),fisico,minimo};
    }).filter(Boolean);
    return {section:want,label:want==='prefabricados'?'Prefabricados':'Ferreteria comun',rows};
  }
  function ferreteriaExactAnswer(userText,mod,extra){
    const q=norm(userText);
    const asksLow=/\b(bajo minimo|bajos minimos|debajo del minimo|por debajo del minimo)\b/.test(q);
    const asksZero=/\b(agotad|sin stock|stock cero|a cero)\b/.test(q);
    const asksTotal=/\b(stock total|cuanto stock|cuanto tengo en stock|total de stock)\b/.test(q);
    if(!asksLow&&!asksZero&&!asksTotal)return null;
    const mentionsFer=/\bferreteria\b/.test(q);
    const mentionsPre=/\bprefabricad/.test(q);
    if(mod.id!=='ferreteria'&&!mentionsFer&&!mentionsPre)return null;
    let section=mentionsPre?'prefabricados':mentionsFer?'ferreteria':'';
    let snap=null;
    if(mod.id==='ferreteria'&&extra&&typeof extra==='object'){
      const active=norm(extra.apartadoActual||extra?.interfaz?.apartado||'');
      const activeSection=active.includes('prefabric')?'prefabricados':'ferreteria';
      if(!section)section=activeSection;
      if(section===activeSection){
        let rows=Array.isArray(extra.materialesVisibles)?extra.materialesVisibles:[];
        if(asksLow&&Array.isArray(extra.bajoMinimo))rows=extra.bajoMinimo;
        if(asksZero&&Array.isArray(extra.agotados))rows=extra.agotados;
        snap={section,label:text(extra.apartadoActual)||(section==='prefabricados'?'Prefabricados':'Ferreteria comun'),rows:rows.map(r=>({material:text(r.material),familia:text(r.familia),unidad:text(r.unidad||'ud'),ubicacion:text(r.ubicacion),fisico:num(r.fisico),minimo:num(r.minimo)})),summary:extra.resumen||{}};
      }
    }
    if(!section)section='ferreteria';
    // Si el módulo actual ha entregado una instantánea válida, incluso una lista vacía
    // (por ejemplo 0 materiales bajo mínimo), esa respuesta es autoritativa. No caer
    // al localStorage porque puede contener una copia anterior a la última sincronización.
    if(!snap)snap=ferreteriaStoreSnapshot(section);
    if(!snap)return null;
    const label=snap.label|| (section==='prefabricados'?'Prefabricados':'Ferreteria comun');
    if(asksLow){
      const rows=snap.rows.filter(r=>r.fisico>0&&r.minimo>0&&r.fisico<=r.minimo);
      if(!rows.length)return {handled:true,text:'No hay ningun material bajo minimo en **'+label+'**.'};
      const body=rows.slice(0,30).map(r=>'| '+mdSafe(r.material)+' | **'+fmtLocal(r.fisico)+' '+mdSafe(r.unidad)+'** | '+fmtLocal(r.minimo)+' '+mdSafe(r.unidad)+' |').join('\n');
      return {handled:true,text:'| Material | Fisico | Minimo |\n|---|---:|---:|\n'+body+'\n\n**Total:** '+rows.length+' material'+(rows.length===1?'':'es')+' bajo minimo en '+label+'.'};
    }
    if(asksZero){
      const rows=snap.rows.filter(r=>r.fisico<=0);
      if(!rows.length)return {handled:true,text:'No hay materiales agotados en **'+label+'**.'};
      const body=rows.slice(0,30).map(r=>'| '+mdSafe(r.material)+' | **'+fmtLocal(r.fisico)+' '+mdSafe(r.unidad)+'** | '+mdSafe(r.familia)+' |').join('\n');
      return {handled:true,text:'| Material | Stock | Familia |\n|---|---:|---|\n'+body+'\n\n**Total:** '+rows.length+' material'+(rows.length===1?'':'es')+' agotado'+(rows.length===1?'':'s')+'.'};
    }
    const total=snap.summary&&Number.isFinite(Number(snap.summary.stockFisicoTotal))?Number(snap.summary.stockFisicoTotal):snap.rows.reduce((a,r)=>a+num(r.fisico),0);
    return {handled:true,text:'Stock fisico total de **'+label+'**: **'+fmtLocal(total)+'**.'};
  }
  function localDate(v){
    if(!v)return '—';
    const d=new Date(v);
    if(Number.isNaN(d.getTime()))return text(v)||'—';
    return d.toLocaleDateString('es-ES');
  }
  function localDateTime(v){
    if(!v)return '—';
    const d=new Date(v);
    if(Number.isNaN(d.getTime()))return text(v)||'—';
    return d.toLocaleString('es-ES');
  }
  function localWords(v){
    return norm(v)
      .replace(/\bmetros?\b/g,'metro')
      .replace(/\bmilimetros?\b/g,'mm')
      .replace(/\bcentimetros?\b/g,'cm')
      .replace(/\bherramientas?\b/g,'herramienta')
      .replace(/\bentregas?\b/g,'entrega')
      .replace(/\breposiciones?\b/g,'reposicion')
      .replace(/\bprestadas?\b|\bprestados?\b/g,'prestado')
      .split(/\s+/).filter(Boolean);
  }
  function localIncludesToken(q,token){
    if(!token)return false;
    const qq=' '+localWords(q).join(' ')+' ';
    const tt=' '+localWords(token).join(' ')+' ';
    return qq.includes(tt);
  }
  function localScore(q,value,{firstBoost=0}={}){
    const nq=norm(q), nv=norm(value);
    if(!nv)return 0;
    let score=nq.includes(nv)?20:0;
    const toks=localWords(value).filter(t=>t.length>1||/^\d+$/.test(t));
    toks.forEach((t,i)=>{if(localWords(q).includes(t))score+=(i===0&&firstBoost?firstBoost:3);});
    return score;
  }
  function bestLocalCandidate(q,rows,getValue,opts={}){
    let best=null,bestScore=0,ties=0;
    const seen=new Set();
    for(const row of rows||[]){
      const raw=getValue(row);
      const key=norm(raw);
      if(!key||seen.has(key))continue;
      seen.add(key);
      const sc=localScore(q,raw,opts);
      if(sc>bestScore){best=row;bestScore=sc;ties=1;}
      else if(sc>0&&sc===bestScore){ties++;}
    }
    return bestScore>0&&ties===1?best:null;
  }
  function localEditDistance(a,b){
    const aa=String(a||''),bb=String(b||'');
    if(!aa)return bb.length;if(!bb)return aa.length;
    let prev=Array.from({length:bb.length+1},(_,i)=>i);
    for(let i=1;i<=aa.length;i++){
      const cur=[i];
      for(let j=1;j<=bb.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(aa[i-1]===bb[j-1]?0:1));
      prev=cur;
    }
    return prev[bb.length];
  }
  function localVoiceKey(v){
    return norm(v).replace(/h/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
  }
  function bestLocalOperatorCandidate(q,rows,getValue,opts={}){
    const exact=bestLocalCandidate(q,rows,getValue,opts);
    if(exact)return exact;
    const stop=new Set(['cuant','cuanta','cuantas','cuanto','cuantos','entrega','entregas','reposicion','reposiciones','incidencia','incidencias','herramienta','herramientas','metro','metros','tiene','tienen','del','los','las','una','uno','para','por','con','sin','donde','quien','recogio','ultima','ultimo','media','promedio','intervalo','frecuencia']);
    const qTokens=localVoiceKey(q).split(/\s+/).filter(t=>t.length>=4&&!stop.has(t));
    if(!qTokens.length)return null;
    let best=null,bestDist=999,bestLen=0,ties=0;
    const seen=new Set();
    for(const row of rows||[]){
      const raw=text(getValue(row));
      const key=norm(raw);if(!key||seen.has(key))continue;seen.add(key);
      const first=(localVoiceKey(raw).split(/\s+/).filter(Boolean)[0]||'');
      if(first.length<4)continue;
      let rowDist=999,rowTokenLen=0;
      for(const qt of qTokens){
        const d=localEditDistance(qt,first);
        if(d<rowDist){rowDist=d;rowTokenLen=Math.max(qt.length,first.length);}
      }
      const allowed=rowTokenLen>=7?2:1;
      if(rowDist>allowed)continue;
      if(rowDist<bestDist){best=row;bestDist=rowDist;bestLen=rowTokenLen;ties=1;}
      else if(rowDist===bestDist&&rowTokenLen===bestLen){ties++;}
    }
    return best&&ties===1?best:null;
  }
  function localOperatorWasFuzzy(q,name){
    return !!name&&localScore(q,name,{firstBoost:6})===0;
  }
  function recentUserQueryContext(userText){
    const q=norm(userText);
    if(!/^(donde|donde esta|donde esta ahora|quien|quien lo tiene|quien la tiene|quien recogio|cuando|cuando fue|cuantas|cuantos)$/.test(q))return userText;
    const prev=(state.history||[]).filter(x=>x&&x.role==='user').slice(-2).map(x=>text(x.content)).filter(Boolean);
    return prev.length?(prev.join(' ')+' '+userText):userText;
  }
  function herramientasStoreSnapshot(){
    const raw=readStore('tool_loans_db_v14_lib');
    const db=parseJson(raw,null);
    if(!db||typeof db!=='object')return null;
    const departments=Array.isArray(db.departments)?db.departments:[];
    const operators=(Array.isArray(db.operators)?db.operators:[]).filter(o=>!o?.archived);
    const deptNameFor=(op)=>{
      const d=departments.find(x=>String(x?.id||'')===String(op?.departmentId||''));
      return text(d?.name||op?.dept||'Sin departamento');
    };
    const commonLoans=[];
    for(const t of (Array.isArray(db.tools)?db.tools:[])){
      if(t?.archived)continue;
      for(const l of (Array.isArray(t?.loans)?t.loans:[])){
        if(String(l?.status||'active')==='closed'||num(l?.qty)<=0)continue;
        commonLoans.push({
          herramienta:text(t?.name),familia:text(t?.family),cantidad:num(l?.qty),operario:text(l?.operator),recoge:text(l?.pickupBy||l?.operator),zona:text(l?.zone),variante:text(l?.variant),salida:text(l?.outAt),devolucionPrevista:text(l?.dueAt),notas:text(l?.notes)
        });
      }
    }
    const deliveries=[];
    for(const d of (Array.isArray(db.personalDeliveries)?db.personalDeliveries:[])){
      if(!d||String(d?.status||'active')==='cancelled')continue;
      for(const it of (Array.isArray(d?.items)?d.items:[])){
        deliveries.push({
          deliveryId:text(d?.id),operatorId:text(d?.operatorId),operario:text(d?.operatorName),departamento:text(d?.departmentName),entregaRealizadaPor:text(d?.deliveredBy),motivo:text(d?.reason),notas:text(d?.notes),fecha:text(d?.at||d?.createdAt),toolId:text(it?.toolId),herramienta:text(it?.name),variante:text(it?.variant),cantidad:num(it?.qty)
        });
      }
    }
    const assignments=(Array.isArray(db.personalAssignments)?db.personalAssignments:[]).filter(a=>num(a?.qty)>0).map(a=>({
      id:text(a?.id),operatorId:text(a?.operatorId),operario:text(a?.operatorName),departamento:text(a?.departmentName),toolId:text(a?.toolId),herramienta:text(a?.toolName),cantidad:num(a?.qty),danadas:num(a?.damagedQty),roturas:num(a?.brokenQty),desgaste:num(a?.wornQty),perdidas:num(a?.missingQty)
    }));
    const personalLoans=(Array.isArray(db.personalLoans)?db.personalLoans:[]).filter(l=>String(l?.status||'active')==='active'&&num(l?.qty)>0).map(l=>({
      herramienta:text(l?.toolName),cantidad:num(l?.qty),responsable:text(l?.ownerName),poseedorActual:text(l?.borrowerName),departamentoPoseedor:text(l?.borrowerDepartmentName),operarioOcasional:!!l?.borrowerOccasional,salida:text(l?.outAt),devolucionPrevista:text(l?.dueAt),notas:text(l?.notes)
    }));
    const personalHistory=(Array.isArray(db.personalHistory)?db.personalHistory:[]).map(h=>({
      fecha:text(h?.at),tipo:text(h?.type),operatorId:text(h?.operatorId),operario:text(h?.operatorName),otroOperarioId:text(h?.otherOperatorId),otroOperario:text(h?.otherOperatorName),departamento:text(h?.departmentName),herramienta:text(h?.toolName),cantidad:num(h?.qty),motivo:text(h?.reason),condicion:text(h?.condition),notas:text(h?.notes),prestamoId:text(h?.loanId),entregaId:text(h?.deliveryId)
    }));
    return {db,departments,operators:operators.map(o=>({id:text(o?.id),nombre:text(o?.name),departamento:deptNameFor(o)})),commonLoans,deliveries,assignments,personalLoans,personalHistory};
  }
  function reasonLabelLocal(v){
    return ({alta:'Alta / incorporación',ampliacion:'Ampliación',reposicion:'Reposición',desgaste:'Desgaste',rotura:'Rotura',perdida:'Pérdida',otro:'Otro'})[norm(v)]||text(v)||'—';
  }
  function exactCommonLoanAnswer(q,commonLoans){
    if(!Array.isArray(commonLoans))return null;
    const intentLoan=/\b(prestad[a-z0-9_-]*|prestam[a-z0-9_-]*|quien tiene|quien recogio|recogio|donde esta|donde)\b/.test(q);
    if(!intentLoan)return null;
    const ctx=recentUserQueryContext(q);
    const tool=bestLocalCandidate(ctx,commonLoans,r=>[r.herramienta,r.variante].filter(Boolean).join(' '));
    const op=bestLocalOperatorCandidate(ctx,commonLoans,r=>r.operario,{firstBoost:5});
    let rows=commonLoans.slice();
    if(tool){const key=norm([tool.herramienta,tool.variante].filter(Boolean).join(' '));rows=rows.filter(r=>norm([r.herramienta,r.variante].filter(Boolean).join(' '))===key);}
    if(op){const key=norm(op.operario);rows=rows.filter(r=>norm(r.operario)===key);}
    if(/\bquien recogio|\brecogio\b/.test(q)){
      if(rows.length===1){const r=rows[0];return {handled:true,text:'La **'+mdSafe(r.herramienta)+(r.variante?' ('+mdSafe(r.variante)+')':'')+'** prestada a **'+mdSafe(r.operario)+'** la recogió **'+mdSafe(r.recoge||r.operario)+'**.'};}
      if(rows.length>1){const body=rows.slice(0,30).map(r=>'| '+mdSafe(r.herramienta+(r.variante?' · '+r.variante:''))+' | '+mdSafe(r.operario)+' | **'+mdSafe(r.recoge||r.operario)+'** |').join('\n');return {handled:true,text:'| Herramienta | Operario | Recogió |\n|---|---|---|\n'+body};}
      return tool||op?{handled:true,text:'No encuentro un préstamo activo que coincida con esa herramienta y operario.'}:null;
    }
    if(/\bdonde\b/.test(q)){
      if(rows.length===1){const r=rows[0];return {handled:true,text:'La **'+mdSafe(r.herramienta)+(r.variante?' ('+mdSafe(r.variante)+')':'')+'** está prestada a **'+mdSafe(r.operario)+'**'+(r.zona?' en **'+mdSafe(r.zona)+'**':' y no tiene una zona registrada')+'.'};}
      if(rows.length>1&&tool){const body=rows.slice(0,20).map(r=>'| '+mdSafe(r.operario)+' | '+mdSafe(r.zona||'Sin zona')+' |').join('\n');return {handled:true,text:'| Operario | Zona |\n|---|---|\n'+body};}
      if(!tool&&!op&&commonLoans.length===1){const r=commonLoans[0];return {handled:true,text:'La **'+mdSafe(r.herramienta)+'** está prestada a **'+mdSafe(r.operario)+'**'+(r.zona?' en **'+mdSafe(r.zona)+'**':' y no tiene una zona registrada')+'.'};}
      return null;
    }
    if(/\b(quien tiene|a quien|prestadas ahora|prestados ahora|que herramientas.*prestad|herramientas.*prestad)\b/.test(q)){
      if(!commonLoans.length)return {handled:true,text:'No hay herramientas comunes prestadas ahora mismo.'};
      if(rows.length===1&&tool){const r=rows[0];return {handled:true,text:'La **'+mdSafe(r.herramienta)+(r.variante?' ('+mdSafe(r.variante)+')':'')+'** la tiene **'+mdSafe(r.operario)+'**'+(r.zona?' · Zona: **'+mdSafe(r.zona)+'**':'')+'.'};}
      const use=tool||op?rows:commonLoans;
      const body=use.slice(0,40).map(r=>'| '+mdSafe(r.herramienta+(r.variante?' · '+r.variante:''))+' | **'+mdSafe(r.operario)+'** | '+mdSafe(r.zona||'—')+' |').join('\n');
      return {handled:true,text:'| Herramienta | Operario | Zona |\n|---|---|---|\n'+body+'\n\n**Total:** '+use.length+' préstamo'+(use.length===1?'':'s')+' activo'+(use.length===1?'':'s')+'.'};
    }
    return null;
  }
  function exactPersonalDeliveryAnswer(q,snap){
    const intents=/\b(entreg[a-z0-9_-]*|reposicion[a-z0-9_-]*|ultima entrega|media|promedio|intervalo|cada cuanto|frecuencia)\b/.test(q);
    if(!intents||!snap?.deliveries?.length)return null;
    const operator=bestLocalOperatorCandidate(q,snap.deliveries,r=>r.operario,{firstBoost:6});
    const tool=bestLocalCandidate(q,snap.deliveries,r=>[r.herramienta,r.variante].filter(Boolean).join(' '));
    const dep=bestLocalCandidate(q,snap.deliveries,r=>r.departamento,{firstBoost:2});
    if(!operator&&!tool)return null;
    if(!operator&&tool){
      const namedTail=q.match(/\btiene\s+([a-z0-9_-]{4,})\b/);
      const generic=new Set(['esta','este','esto','alguno','alguna','alguien','ahora']);
      if(namedTail&&!generic.has(namedTail[1]))return {handled:true,text:'No identifico con seguridad el operario dictado como **'+mdSafe(namedTail[1])+'**. Repite solo su nombre y no asignare la consulta a otra persona.'};
    }
    let rows=snap.deliveries.slice();
    if(operator){const k=norm(operator.operario);rows=rows.filter(r=>norm(r.operario)===k);}
    if(tool){const k=norm([tool.herramienta,tool.variante].filter(Boolean).join(' '));rows=rows.filter(r=>norm([r.herramienta,r.variante].filter(Boolean).join(' '))===k);}
    if(dep&&/\bdepartamento|los del hierros|construccion|electricidad|mantenimiento|jardineria|direccion|taller\b/.test(q)){const k=norm(dep.departamento);rows=rows.filter(r=>norm(r.departamento)===k);}
    if(!rows.length)return {handled:true,text:'No encuentro entregas de dotación personal que coincidan con esa consulta.'};
    rows.sort((a,b)=>(Date.parse(b.fecha)||0)-(Date.parse(a.fecha)||0));
    const repos=rows.filter(r=>!['alta','ampliacion'].includes(norm(r.motivo)));
    const units=rows.reduce((a,r)=>a+num(r.cantidad),0);
    const who=operator?operator.operario:(rows[0]?.operario||'');
    const toolLabel=tool?[tool.herramienta,tool.variante].filter(Boolean).join(' · '):'';
    const voicePrefix=operator&&localOperatorWasFuzzy(q,operator.operario)?('He interpretado el nombre dictado como **'+mdSafe(operator.operario)+'**. '):'';
    if(/\b(media|promedio|intervalo|cada cuanto|frecuencia)\b/.test(q)){
      const times=rows.map(r=>Date.parse(r.fecha)||0).filter(Boolean).sort((a,b)=>a-b);
      if(times.length<2)return {handled:true,text:voicePrefix+'Para **'+mdSafe(toolLabel||'esa herramienta')+'** de **'+mdSafe(who||'ese operario')+'** solo hay '+times.length+' entrega registrada; todavía no se puede calcular una media entre entregas.'};
      let total=0;for(let i=1;i<times.length;i++)total+=times[i]-times[i-1];
      const days=total/(times.length-1)/86400000;
      return {handled:true,text:voicePrefix+'Intervalo medio de **'+mdSafe(toolLabel||'entregas')+'** para **'+mdSafe(who)+'**: **'+fmtLocal(days)+' días** · '+rows.length+' entregas registradas.'};
    }
    if(/\bultima entrega|ultima vez|cuando.*entreg/.test(q)){
      const r=rows[0];
      return {handled:true,text:voicePrefix+'Última entrega'+(toolLabel?' de **'+mdSafe(toolLabel)+'**':'')+(who?' a **'+mdSafe(who)+'**':'')+': **'+localDate(r.fecha)+'** · '+reasonLabelLocal(r.motivo)+(r.entregaRealizadaPor?' · Entregó: **'+mdSafe(r.entregaRealizadaPor)+'**':'')+'.'};
    }
    if(/\breposicion/.test(q)&&/\b(cuant|numero|total|tiene|ha tenido|recibido)\b/.test(q)){
      const rUnits=repos.reduce((a,r)=>a+num(r.cantidad),0);
      return {handled:true,text:voicePrefix+'**'+mdSafe(who||'El operario')+'** tiene **'+repos.length+' '+(repos.length===1?'reposición':'reposiciones')+'**'+(toolLabel?' de **'+mdSafe(toolLabel)+'**':'')+' · **'+fmtLocal(rUnits)+' uds.** repuestas.'};
    }
    if(/\b(cuant|numero|total|tiene|ha recibido|recibido)\b/.test(q)){
      return {handled:true,text:voicePrefix+'**'+mdSafe(who||'El operario')+'** tiene **'+rows.length+' entrega'+(rows.length===1?'':'s')+'**'+(toolLabel?' de **'+mdSafe(toolLabel)+'**':'')+' · **'+fmtLocal(units)+' uds.** entregadas'+(repos.length?' · '+repos.length+' '+(repos.length===1?'reposición':'reposiciones'):'')+'.'};
    }
    return null;
  }
  function historyIncidentKindLocal(h){
    const type=norm(h?.tipo);
    if(type==='incident'){
      const r=norm(h?.motivo);
      if(r==='rotura')return 'Rotura';
      if(r==='desgaste')return 'Desgaste';
      if(r==='perdida')return 'Pérdida';
      return 'Otra';
    }
    if(type==='loan_return'){
      const c=norm(h?.condicion);
      if(c==='broken')return 'Rotura';
      if(c==='worn')return 'Desgaste';
      if(c==='lost')return 'Pérdida';
      if(c==='damaged')return 'Otra';
    }
    return '';
  }
  function exactPersonalHistoryIncidentAnswer(q,snap){
    if(!snap)return null;
    if(!/\b(historico|historial|historicas|historicos)\b/.test(q))return null;
    if(!/\b(incidencia|incidencias|rotura|roturas|perdida|perdidas|desgaste|danad)\b/.test(q))return null;
    const history=Array.isArray(snap.personalHistory)?snap.personalHistory:[];
    const operator=bestLocalOperatorCandidate(q,history,r=>r.operario,{firstBoost:6})||bestLocalOperatorCandidate(q,snap.operators||[],r=>r.nombre,{firstBoost:6});
    if(!operator)return null;
    const opName=text(operator.operario||operator.nombre);
    const voicePrefix=localOperatorWasFuzzy(q,opName)?('He interpretado el nombre dictado como **'+mdSafe(opName)+'**. '):'';
    let rows=history.filter(r=>norm(r.operario)===norm(opName)).map(r=>({...r,incKind:historyIncidentKindLocal(r)})).filter(r=>r.incKind);
    const tool=bestLocalCandidate(q,rows,r=>r.herramienta);
    if(tool){const k=norm(tool.herramienta);rows=rows.filter(r=>norm(r.herramienta)===k);}
    const units=rows.reduce((a,r)=>a+Math.max(1,num(r.cantidad)),0);
    const activeRows=(snap.assignments||[]).filter(r=>norm(r.operario)===norm(opName));
    const active=activeRows.reduce((a,r)=>a+num(r.danadas)+num(r.roturas)+num(r.desgaste)+num(r.perdidas),0);
    if(!rows.length)return {handled:true,text:voicePrefix+'**'+mdSafe(opName)+'** no tiene incidencias registradas en el histórico'+(tool?' para **'+mdSafe(tool.herramienta)+'**':'')+'. Incidencias activas ahora: **'+fmtLocal(active)+'**.'};
    const grouped=new Map();
    for(const r of rows){
      const toolName=text(r.herramienta)||'Herramienta sin identificar';
      const key=norm(toolName)+'|'+r.incKind;
      if(!grouped.has(key))grouped.set(key,{herramienta:toolName,tipo:r.incKind,events:0,units:0});
      const g=grouped.get(key),u=Math.max(1,num(r.cantidad));
      g.events++; g.units+=u;
    }
    const body=[...grouped.values()]
      .sort((a,b)=>String(a.herramienta).localeCompare(String(b.herramienta),'es',{sensitivity:'base'})||String(a.tipo).localeCompare(String(b.tipo),'es'))
      .map(v=>'| '+mdSafe(v.herramienta)+' | '+v.tipo+' | **'+v.events+'** | **'+fmtLocal(v.units)+'** |').join('\n');
    return {handled:true,text:voicePrefix+'**'+mdSafe(opName)+'** tiene **'+rows.length+' incidencia'+(rows.length===1?'':'s')+' histórica'+(rows.length===1?'':'s')+'**'+(tool?' de **'+mdSafe(tool.herramienta)+'**':'')+' · **'+fmtLocal(units)+' uds. afectadas**.\n\n| Herramienta | Tipo | Casos | Uds. |\n|---|---|---:|---:|\n'+body+'\n\nIncidencias activas ahora: **'+fmtLocal(active)+'**.'};
  }
  function exactPersonalAssignmentAnswer(q,snap){
    if(!snap)return null;
    if(/\b(historico|historial|historicas|historicos)\b/.test(q))return null;
    const intentTools=/\b(que herramientas|herramientas tiene|dotacion de|dotacion tiene)\b/.test(q);
    const intentInc=/\b(incidencia|incidencias|rotura|roturas|perdida|perdidas|desgaste|danad|dañad)\b/.test(q);
    if(!intentTools&&!intentInc)return null;
    const all=[...(snap.assignments||[]),...(snap.operators||[])];
    const operator=bestLocalOperatorCandidate(q,snap.assignments||[],r=>r.operario,{firstBoost:6})||bestLocalOperatorCandidate(q,snap.operators||[],r=>r.nombre,{firstBoost:6});
    if(!operator)return null;
    const opName=text(operator.operario||operator.nombre);
    const voicePrefix=localOperatorWasFuzzy(q,opName)?('He interpretado el nombre dictado como **'+mdSafe(opName)+'**. '):'';
    let rows=(snap.assignments||[]).filter(r=>norm(r.operario)===norm(opName));
    const tool=bestLocalCandidate(q,rows,r=>r.herramienta);
    if(tool){const k=norm(tool.herramienta);rows=rows.filter(r=>norm(r.herramienta)===k);}
    if(intentInc){
      rows=rows.map(r=>({...r,totalInc:num(r.danadas)+num(r.roturas)+num(r.desgaste)+num(r.perdidas)})).filter(r=>r.totalInc>0);
      if(!rows.length)return {handled:true,text:voicePrefix+'**'+mdSafe(opName)+'** no tiene incidencias activas en su dotación personal.'};
      const body=rows.map(r=>'| '+mdSafe(r.herramienta)+' | '+fmtLocal(r.roturas)+' | '+fmtLocal(r.desgaste)+' | '+fmtLocal(r.perdidas)+' | '+fmtLocal(r.danadas)+' |').join('\n');
      return {handled:true,text:voicePrefix+'| Herramienta | Rotura | Desgaste | Pérdida | Otra |\n|---|---:|---:|---:|---:|\n'+body};
    }
    if(!rows.length)return {handled:true,text:voicePrefix+'**'+mdSafe(opName)+'** no tiene herramientas asignadas en Dotación personal.'};
    const body=rows.sort((a,b)=>String(a.herramienta).localeCompare(String(b.herramienta),'es')).map(r=>'| '+mdSafe(r.herramienta)+' | **'+fmtLocal(r.cantidad)+'** |').join('\n');
    return {handled:true,text:voicePrefix+'| Herramienta | Dotación |\n|---|---:|\n'+body};
  }
  function exactPersonalLoanAnswer(q,snap){
    if(!snap?.personalLoans?.length)return null;
    if(!/\b(prestad[a-z0-9_-]*|prestam[a-z0-9_-]*|quien tiene|poseedor|devolucion)\b/.test(q))return null;
    const loan=bestLocalCandidate(q,snap.personalLoans,r=>[r.herramienta,r.responsable,r.poseedorActual].join(' '));
    if(!loan)return null;
    const rows=snap.personalLoans.filter(r=>{
      const toolScore=localScore(q,r.herramienta);
      const ownerScore=localScore(q,r.responsable,{firstBoost:4});
      return toolScore>0&&(ownerScore>0||!bestLocalCandidate(q,snap.personalLoans,x=>x.responsable,{firstBoost:4}));
    });
    if(rows.length===1){const r=rows[0];return {handled:true,text:'La **'+mdSafe(r.herramienta)+'** de **'+mdSafe(r.responsable)+'** la tiene temporalmente **'+mdSafe(r.poseedorActual)+'**'+(r.operarioOcasional?' (ocasional)':'')+(r.departamentoPoseedor?' · Departamento: '+mdSafe(r.departamentoPoseedor):'')+'.'};}
    return null;
  }
  function herramientasExactAnswer(userText,mod,extra){
    const q=norm(userText);
    const looksRelevant=mod.id==='herramientas'||/\b(herramienta[a-z0-9_-]*|dotacion|prestad[a-z0-9_-]*|prestam[a-z0-9_-]*|reposicion[a-z0-9_-]*|entreg[a-z0-9_-]*|incidencia[a-z0-9_-]*|epi[a-z0-9_-]*|proteccion[a-z0-9_-]*|metro[a-z0-9_-]*|destornillador[a-z0-9_-]*|llave[a-z0-9_-]*|pistola[a-z0-9_-]*|taladro[a-z0-9_-]*|atornillador[a-z0-9_-]*|nivel[a-z0-9_-]*)\b/.test(q);
    if(!looksRelevant)return null;
    const store=herramientasStoreSnapshot();
    let commonLoans=store?.commonLoans||[];
    if(mod.id==='herramientas'&&extra&&Array.isArray(extra.prestamosActivos))commonLoans=extra.prestamosActivos.map(r=>({herramienta:text(r.herramienta),familia:text(r.familia),cantidad:num(r.cantidad),operario:text(r.operario),recoge:text(r.recoge),zona:text(r.zona),variante:text(r.variante),salida:text(r.salida),devolucionPrevista:text(r.devolucionPrevista),notas:text(r.notas)}));
    const snap=store||{deliveries:[],assignments:[],personalLoans:[],personalHistory:[],operators:[]};
    if(!store&&mod.id==='herramientas'&&extra&&Array.isArray(extra.historicoDotacionPersonal))snap.personalHistory=extra.historicoDotacionPersonal.map(h=>({fecha:text(h.fecha),tipo:text(h.tipo),operatorId:text(h.operarioId),operario:text(h.operario),otroOperarioId:text(h.otroOperarioId),otroOperario:text(h.otroOperario),departamento:text(h.departamento),herramienta:text(h.herramienta),cantidad:num(h.cantidad),motivo:text(h.motivo),condicion:text(h.condicion),notas:text(h.notas),prestamoId:text(h.prestamoId),entregaId:text(h.entregaId)}));
    return exactPersonalLoanAnswer(q,snap)||exactCommonLoanAnswer(q,commonLoans)||exactPersonalDeliveryAnswer(q,snap)||exactPersonalHistoryIncidentAnswer(q,snap)||exactPersonalAssignmentAnswer(q,snap)||null;
  }
  function flowExactAnswer(userText){
    const q=norm(userText);
    if(!/\b(fabricacion|pintura|almacen|entregad)/.test(q))return null;
    if(!/\b(cuant|unidad|unidades|pedido|pedidos|total)\b/.test(q))return null;
    const data=realDataForQuery(userText);
    if(!data?.fuentes?.preparacion_fabricacion?.cargado)return null;
    const s=data.resumen_flujo_real||{};
    const phases=[];
    if(/\bfabricacion\b/.test(q))phases.push(['Fabricacion','pedidos_en_fabricacion','unidades_en_fabricacion']);
    if(/\bpintura\b/.test(q))phases.push(['Pintura','pedidos_en_pintura','unidades_en_pintura']);
    if(/\balmacen\b/.test(q))phases.push(['Almacen','pedidos_en_almacen','unidades_en_almacen']);
    if(/\bentregad/.test(q))phases.push(['Entregado','pedidos_con_entrega','unidades_entregadas']);
    if(!phases.length)return null;
    const asksPedidos=/\bpedido|pedidos\b/.test(q);
    const asksUnits=/\bunidad|unidades\b/.test(q);
    if(asksPedidos&&asksUnits){
      const body=phases.map(([label,pk,uk])=>'| '+label+' | **'+fmtLocal(s[pk])+'** | **'+fmtLocal(s[uk])+'** |').join('\n');
      return {handled:true,text:'| Fase | Pedidos | Unidades |\n|---|---:|---:|\n'+body};
    }
    if(asksPedidos){
      const body=phases.map(([label,pk])=>'| '+label+' | **'+fmtLocal(s[pk])+'** |').join('\n');
      return {handled:true,text:'| Fase | Pedidos |\n|---|---:|\n'+body};
    }
    const body=phases.map(([label,,uk])=>'| '+label+' | **'+fmtLocal(s[uk])+'** |').join('\n');
    return {handled:true,text:'| Fase | Unidades |\n|---|---:|\n'+body};
  }
  function stockExactAnswer(userText,mod,extra){
    const q=norm(userText);
    if(mod.id!=='stock'&&extra?.modulo!=='Stock por empresa')return null;
    if(!extra||extra.error)return null;
    if(needsCentralReasoning(userText))return null;
    if(/\b(que significa|significado|como funciona|explica|explicame|por que|regla)\b/.test(q))return null;
    const currentShape=Array.isArray(extra.materialesVisibles)||!!extra.resumen||!!extra.empresaActiva;
    const loaded=extra?.carga?.cargado!==undefined?!!extra.carga.cargado:currentShape;
    if(!loaded)return null;
    const factual=/\b(cuant[a-z0-9_-]*|dime|muestra|lista|hay|tengo|queda|quedan|cual|cuales|stock|existenc[a-z0-9_-]*|disponibl[a-z0-9_-]*|libre[a-z0-9_-]*|fisic[a-z0-9_-]*|reserv[a-z0-9_-]*|asignad[a-z0-9_-]*|agotad[a-z0-9_-]*|bajo minimo|deud[a-z0-9_-]*|debo|debe|deben|prestad[a-z0-9_-]*|recibid[a-z0-9_-]* prestad[a-z0-9_-]*)\b/.test(q);
    const materialShape=/\b(?:ral\s*\d+|\d+(?:[.,]\d+)?\s*x\s*\d+(?:[.,]\d+)?|[oø]\s*\d+)\b/.test(q);
    if(!factual&&!materialShape)return null;

    const companyName=text(extra?.empresaActiva?.nombre||extra?.interfaz?.empresaActiva||extra?.interfaz?.empresaMostrada||'empresa activa');
    const stockType=text(extra?.tipoStock||extra?.interfaz?.tipoActivo||extra?.interfaz?.tipoMostrado||'stock');
    const scope=mdSafe(companyName)+' · '+mdSafe(stockType);
    const summary=extra.resumenConsulta||extra.resumen||{};
    const rawRows=Array.isArray(extra.stockConsultado)?extra.stockConsultado:(Array.isArray(extra.materialesVisibles)?extra.materialesVisibles:[]);
    let rows=rawRows.map(row=>({
      ...row,
      empresa:text(row.empresa||row.empresaNombre||companyName),
      material:text(row.material||row.nombre||row.name),
      familia:text(row.familia||row.family),
      unidad:text(row.unidad||row.unit||'ud'),
      fisico:num(row.fisico??row.physical),
      reservado:num(row.reservado??row.reservadoVisible??(num(row.reservaDirecta)+num(row.asignadoTecnico))),
      libre:num(row.libre??row.free),
      minimo:num(row.minimo??row.minimum),
      deudaConOtrasEmpresas:num(row.deudaConOtrasEmpresas??row.debo??row.recibidoPrestado),
      otrasEmpresasDeben:num(row.otrasEmpresasDeben??row.meDeben??row.prestadoAOtraEmpresa),
      agotado:row.agotado!==undefined?!!row.agotado:num(row.libre??row.free)<=0,
      bajoMinimo:row.bajoMinimo!==undefined?!!row.bajoMinimo:(num(row.libre??row.free)>0&&num(row.libre??row.free)<=num(row.minimo??row.minimum))
    }));

    const asksLow=/\b(bajo minimo|bajos minimos|debajo del minimo|por debajo del minimo)\b/.test(q);
    const asksZero=/\b(agotad[a-z0-9_-]*|sin stock|stock cero|a cero)\b/.test(q);
    const asksReserved=/\b(reserv[a-z0-9_-]*|asignad[a-z0-9_-]*)\b/.test(q);
    const asksDebt=/\b(deud[a-z0-9_-]*|debo|debe|deben|prestad[a-z0-9_-]*|recibid[a-z0-9_-]* prestad[a-z0-9_-]*)\b/.test(q);
    const asksPhysical=/\b(fisic[a-z0-9_-]*|real[a-z0-9_-]*|existenc[a-z0-9_-]*)\b/.test(q);
    const asksFree=/\b(disponibl[a-z0-9_-]*|libre[a-z0-9_-]*|queda|quedan)\b/.test(q);
    const asksCount=/\b(cuantos|cuantas|numero|total de materiales|total materiales)\b/.test(q);

    // La integración actual de Stock entrega materialesVisibles sin filtrar por la
    // frase escrita en el chat. R18 filtra localmente por nombre/familia/ubicación
    // para que preguntas como "¿cuánto 80x40 tengo?" no terminen en Groq.
    if(currentShape&&rows.length){
      const stop=new Set(['cuanto','cuantos','cuantas','dime','muestra','lista','hay','tengo','queda','quedan','cual','cuales','stock','existencia','existencias','disponible','disponibles','libre','libres','fisico','fisicos','reservado','reservados','asignado','asignados','agotado','agotados','bajo','minimo','minimos','deuda','deudas','debo','debe','deben','prestado','prestados','recibido','recibidos','material','materiales','empresa','actual','tipo','hierro','pintura','real','unidades','unidad','barras','barra']);
      const specific=tokensFor(userText).filter(t=>!stop.has(t));
      if(specific.length){
        const scored=rows.map(row=>({row,score:scoreText([row.material,row.familia,row.ubicacion].filter(Boolean).join(' '),specific)})).filter(x=>x.score>0);
        if(scored.length)rows=scored.sort((a,b)=>b.score-a.score).map(x=>x.row);
      }
    }
    if(asksLow)rows=rows.filter(r=>r.bajoMinimo);
    if(asksZero)rows=rows.filter(r=>r.agotado);
    if(asksReserved)rows=rows.filter(r=>r.reservado>0);
    if(asksDebt)rows=rows.filter(r=>r.deudaConOtrasEmpresas>0||r.otrasEmpresasDeben>0);

    const hasSpecific=tokensFor(userText).some(t=>!new Set(['cuanto','cuantos','cuantas','dime','muestra','lista','hay','tengo','queda','quedan','cual','cuales','stock','existencia','existencias','disponible','disponibles','libre','libres','fisico','fisicos','reservado','reservados','asignado','asignados','agotado','agotados','bajo','minimo','minimos','deuda','deudas','debo','debe','deben','prestado','prestados','recibido','recibidos','material','materiales','empresa','actual','tipo','hierro','pintura','real','unidades','unidad','barras','barra']).has(t));

    if(asksCount&&!hasSpecific){
      if(asksLow&&Number.isFinite(Number(summary.bajoMinimo)))return {handled:true,text:'Materiales **bajo mínimo** en **'+scope+'**: **'+fmtLocal(summary.bajoMinimo)+'**.'};
      if(asksZero&&Number.isFinite(Number(summary.agotados)))return {handled:true,text:'Materiales **agotados** en **'+scope+'**: **'+fmtLocal(summary.agotados)+'**.'};
    }

    if(!rows.length){
      if(asksLow)return {handled:true,text:'No hay materiales **bajo mínimo** en **'+scope+'** para esta consulta.'};
      if(asksZero)return {handled:true,text:'No hay materiales **agotados** en **'+scope+'** para esta consulta.'};
      if(asksReserved)return {handled:true,text:'No hay materiales con **stock reservado** para esta consulta.'};
      if(asksDebt)return {handled:true,text:'No hay préstamos ni deudas de material para esta consulta.'};
      return {handled:true,text:'No encuentro ninguna ficha de stock que coincida con la consulta en los datos cargados.'};
    }

    if(asksCount&&(asksLow||asksZero||asksReserved||asksDebt)){
      const label=asksLow?'bajo mínimo':asksZero?'agotados':asksReserved?'con reserva':'con deuda/préstamo';
      return {handled:true,text:'Materiales **'+label+'** en **'+scope+'**: **'+fmtLocal(rows.length)+'**.'};
    }

    const rowName=row=>{
      const current=norm(companyName);
      const company=norm(row.empresa||'');
      return mdSafe(row.material)+(company&&company!==current?' · '+mdSafe(row.empresa):'');
    };
    const unit=row=>mdSafe(row.unidad||'ud');
    let header='';
    let body='';
    if(asksLow){
      header='| Material | Libre | Mínimo |\n|---|---:|---:|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.libre)+' '+unit(row)+'** | '+fmtLocal(row.minimo)+' '+unit(row)+' |').join('\n');
    }else if(asksZero){
      header='| Material | Libre | Unidad |\n|---|---:|---|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.libre)+'** | '+unit(row)+' |').join('\n');
    }else if(asksDebt){
      header='| Material | Debo | Me deben |\n|---|---:|---:|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.deudaConOtrasEmpresas)+' '+unit(row)+'** | '+fmtLocal(row.otrasEmpresasDeben)+' '+unit(row)+' |').join('\n');
    }else if(asksReserved){
      header='| Material | Reservado | Libre |\n|---|---:|---:|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.reservado)+' '+unit(row)+'** | '+fmtLocal(row.libre)+' '+unit(row)+' |').join('\n');
    }else if(asksFree&&!asksPhysical){
      header='| Material | Libre | Unidad |\n|---|---:|---|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.libre)+'** | '+unit(row)+' |').join('\n');
    }else{
      header='| Material | Físico | Libre |\n|---|---:|---:|\n';
      body=rows.slice(0,30).map(row=>'| '+rowName(row)+' | **'+fmtLocal(row.fisico)+' '+unit(row)+'** | '+fmtLocal(row.libre)+' '+unit(row)+' |').join('\n');
    }
    const totalKnown=Number(extra.stockConsultadoTotal||summary.materiales||rows.length);
    const truncated=!!extra.stockConsultadoTruncado||(currentShape&&Number.isFinite(totalKnown)&&totalKnown>rawRows.length);
    const note=truncated?'\n\nMostradas hasta **30** fichas de los datos disponibles en pantalla/contexto.':(summary.avisoSuma?'\n\n'+mdSafe(summary.avisoSuma):'');
    return {handled:true,text:header+body+note};
  }

  function localHumanKey(key){
    return text(key).replace(/([a-záéíóúñ])([A-Z])/g,'$1 $2').replace(/[_-]+/g,' ').trim();
  }
  function localActionCleanLabel(value){
    return text(value)
      .replace(/^\s*[•·▪▫◦→←↩↪✓✔☑□■▣▥▤🛒🗑️🗑📋📦🔗]+\s*/u,'')
      .replace(/\s*\((-?\d+(?:[.,]\d+)?)\)\s*$/,'')
      .replace(/\s+/g,' ')
      .trim();
  }
  function localActionCanonical(value){
    let s=localActionCleanLabel(value);
    let n=norm(s);
    const prepMap=[
      [/^volver a pedidos$/, 'Volver a pedidos'],
      [/^menu$/, 'Menú'],
      [/^marcar todo pedido$/, 'Marcar todo pedido'],
      [/^copiar a compras$/, 'Copiar a compras'],
      [/^eliminar pedido$/, 'Eliminar pedido'],
      [/^mandar a fabricacion$/, 'Mandar a fabricación'],
      [/^recibido$/, 'Recibido'],
      [/^sin reserva$/, 'Sin reserva'],
      [/^asignar libre(?:\s+.*)?$/, 'Asignar libre'],
      [/^asignar de otra empresa(?:\s+.*)?$/, 'Asignar de otra empresa'],
      [/^vincular(?:\s+.*)?$/, 'Vincular'],
      [/^ya pedido$/, 'Ya pedido'],
      [/^marcar como pedido$/, 'Marcar como pedido']
    ];
    for(const [re,label] of prepMap)if(re.test(n))return label;
    return s;
  }
  function localUniqueActions(values){
    const out=[];
    const seen=new Set();
    for(const value of values||[]){
      const label=localActionCanonical(value);
      const key=norm(label);
      if(!key||seen.has(key))continue;
      seen.add(key);
      out.push(label);
    }
    return out;
  }
  function localModuleActions(extra){
    const direct=Array.isArray(extra?.accionesVisibles)?extra.accionesVisibles.map(text).filter(Boolean):[];
    if(direct.length)return localUniqueActions(direct);
    const vis=visibleSummary();
    // visibleSnapshot() publica los controles como `botones_visibles` y `enlaces_visibles`.
    // Se mantiene compatibilidad con `buttons`/`links` por si algún proveedor antiguo usa esos nombres.
    const rawButtons=Array.isArray(vis?.botones_visibles)?vis.botones_visibles:(Array.isArray(vis?.buttons)?vis.buttons:[]);
    const rawLinks=Array.isArray(vis?.enlaces_visibles)?vis.enlaces_visibles:(Array.isArray(vis?.links)?vis.links:[]);
    const buttons=rawButtons.map(x=>text(x?.text||x?.label||x)).filter(Boolean);
    const links=rawLinks.map(x=>text(x?.text||x?.label||x)).filter(Boolean);
    return localUniqueActions([...buttons,...links]);
  }
  function localPreparationActionGroups(actions){
    const groups={
      'Navegación':[],
      'Acciones del pedido':[],
      'Acciones por material':[],
      'Otros controles':[]
    };
    for(const raw of localUniqueActions(actions)){
      const action=localActionCanonical(raw);
      const key=norm(action);
      if(['volver a pedidos','menu'].includes(key))groups['Navegación'].push(action);
      else if(['marcar todo pedido','copiar a compras','eliminar pedido','mandar a fabricacion'].includes(key))groups['Acciones del pedido'].push(action);
      else if(['recibido','sin reserva','asignar libre','asignar de otra empresa','vincular','ya pedido','marcar como pedido'].includes(key))groups['Acciones por material'].push(action);
      else groups['Otros controles'].push(action);
    }
    return groups;
  }
  function localActionsMarkdown(mod,actions){
    const unique=localUniqueActions(actions);
    if(!unique.length)return '';
    if(mod?.id==='preparacion'){
      const groups=localPreparationActionGroups(unique);
      return Object.entries(groups).filter(([,items])=>items.length).map(([title,items])=>'**'+title+'**\n'+items.map(a=>'• '+mdSafe(a)).join('\n')).join('\n\n');
    }
    return '**Acciones / controles visibles**\n'+unique.map(a=>'• '+mdSafe(a)).join('\n');
  }
  function localModuleRules(extra){
    return Array.isArray(extra?.reglas)?extra.reglas.map(text).filter(Boolean):[];
  }
  function localSummaryEntries(extra){
    const src=(extra?.resumen&&typeof extra.resumen==='object')?extra.resumen:((extra?.resumenConsulta&&typeof extra.resumenConsulta==='object')?extra.resumenConsulta:null);
    if(!src)return [];
    return Object.entries(src).filter(([,v])=>['string','number','boolean'].includes(typeof v)&&text(v)!=='').map(([k,v])=>({key:k,label:localHumanKey(k),value:v}));
  }
  const LOCAL_MODULE_GUIDES={
    menu:['Elige el módulo de Gestión Taller que necesitas abrir.','Usa el asistente para preguntarme dónde está una función o para abrir un módulo interno.','Los terminales, Apps operativas y Programas de Dirección quedan fuera de esta navegación global.'],
    calculo:['Selecciona o carga el concepto que vas a calcular.','Indica empresa, unidades y las variables necesarias.','Pulsa Calcular y revisa materiales/resultado.','Cuando esté correcto, genera la hoja o envía a Preparación según el flujo del pedido.'],
    pedido_material:['Localiza el pedido o material que necesitas revisar.','Comprueba cantidades y datos del pedido.','Usa las acciones visibles para continuar el flujo sin modificar datos desde la IA.'],
    preparacion:['Abre la OT que vas a preparar.','Revisa físico, reservado/libre y las líneas pendientes.','Registra las recepciones desde los controles del módulo cuando corresponda.','Cuando el material esté preparado, usa Mandar a fabricación.'],
    agenda:['Localiza o crea la orden de trabajo.','Revisa fechas, prioridad, operario y estado.','Usa las acciones de la OT para enviarla a Cálculo o continuar su flujo.','Comprueba avisos y trabajos retrasados antes de cerrar.'],
    fabricacion:['Abre la empresa o la OT que vas a gestionar.','Revisa las unidades que siguen en Fabricación y las que ya han pasado de fase.','Usa los controles de la OT para mover únicamente las cantidades que correspondan.','Comprueba el reparto FAB / PINT / ALM / ENT antes de terminar.'],
    ferreteria:['Selecciona Ferretería común o Prefabricados.','Busca el material por nombre, familia o ubicación.','Usa + Entrada para recepciones y Salida para consumos manuales.','Revisa Bajo mínimo y Agotado para detectar faltas.'],
    tableros:['Selecciona Tableros DM o Tableros AGLOMERADO.','Busca el tablero o familia.','Usa Entrada para recepciones y Salida para consumos.','Revisa reservas, bajo mínimos y agotados antes de pedir material.'],
    almacen:['Localiza la OT o empresa que quieras revisar.','Comprueba qué unidades están realmente en Almacén y cuáles ya se entregaron.','Usa los controles visibles para registrar la entrega correspondiente.'],
    ubicaciones:['Rellena Empresa y, si procede, contacto, teléfono, dirección, Maps y notas.','Pulsa Guardar para dar de alta o actualizar la ficha.','Usa el buscador para localizar una empresa.','Desde el listado puedes abrir Maps, compartir por WhatsApp, editar o borrar.'],
    stock:['Selecciona la empresa activa y después Hierro o Pintura.','Busca el material por nombre, familia o ubicación.','Revisa Físico, Reservado, Prestado, Recibido prestado y Libre.','Usa + Entrada para recepciones o Reservar a trabajo para una OT.','Comprueba deudas, reservas, bajo mínimos y agotados antes de realizar pedidos.'],
    pintura:['Introduce o recibe los datos del concepto que vas a calcular.','Revisa geometría, superficie y factores de pintura/disolvente.','Ejecuta el cálculo y comprueba litros/envases resultantes.','Devuelve los factores al Concepto únicamente desde el flujo previsto del módulo.'],
    herramientas:['Elige el apartado: préstamos, EPIs o Dotación personal.','Busca el operario o herramienta que quieres revisar.','Consulta disponibilidad, préstamos, incidencias, reposiciones e histórico.','Las altas, préstamos, devoluciones o entregas se hacen con los botones del módulo; la IA solo informa.'],
    nesting:['Selecciona el material y espesor de la chapa.','Define las piezas y sus cantidades.','Elige los formatos disponibles y revisa las opciones de distribución.','Comprueba los planos, el número de chapas y los cortes antes de imprimir o exportar.'],
    configuracion:['Busca o abre el concepto que quieras configurar.','Revisa materiales, variables y factores asociados.','Modifica únicamente los campos necesarios y guarda desde los controles del módulo.','Comprueba después el resultado en Cálculo o Cálculo de pintura cuando corresponda.']
  };
  function localPreparationVisibleOrders(){
    const refRe=/\bOT-[A-Z0-9]+(?:-[A-Z0-9]+)*\b/gi;
    const best=new Map();
    const nodes=[...document.querySelectorAll('body *')];
    for(const el of nodes){
      if(!isModuleVisible(el))continue;
      const tag=String(el.tagName||'').toUpperCase();
      if(['SCRIPT','STYLE','NOSCRIPT','OPTION','SVG','PATH'].includes(tag))continue;
      const raw=String(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
      if(raw.length<8||raw.length>850)continue;
      const refs=[...raw.matchAll(refRe)].map(m=>String(m[0]||'').toUpperCase());
      const unique=[...new Set(refs)];
      if(unique.length!==1)continue;
      const q=norm(raw);
      const flags={
        pendiente:/\bpendiente\b/.test(q),
        parcial:/\bparcial\b/.test(q),
        completo:/\bcompleto\b/.test(q),
        enFabricacion:/\ben fabricacion\b/.test(q)
      };
      if(!Object.values(flags).some(Boolean))continue;
      const um=raw.match(/(?:^|[·\s])([0-9]+(?:[.,][0-9]+)?)\s*(?:uds?\.?|unidades?)\b/i);
      const units=um?Number(String(um[1]).replace(',','.')):0;
      const hasUnits=!!um;
      // Preferimos el bloque de tarjeta que contiene referencia + estado + unidades,
      // no el encabezado mínimo ni un contenedor grande que englobe varias zonas.
      const score=raw.length-(hasUnits?260:0);
      const ref=unique[0];
      const current=best.get(ref);
      if(!current||score<current._score){
        best.set(ref,{ref,flags,units,hasUnits,text:raw,_score:score});
      }
    }
    return [...best.values()].map(({_score,...row})=>row);
  }
  function localPreparationScreenReview(){
    const rows=localPreparationVisibleOrders();
    if(!rows.length)return null;
    const count=key=>rows.filter(r=>!!r.flags?.[key]).length;
    const pending=count('pendiente');
    const partial=count('parcial');
    const complete=count('completo');
    const inFab=count('enFabricacion');
    const unitsRows=rows.filter(r=>r.hasUnits);
    const units=unitsRows.reduce((a,r)=>a+Number(r.units||0),0);
    const table=[
      ['Pedidos visibles',rows.length],
      ['Pendiente',pending],
      ['Parcial',partial],
      ['Completo',complete],
      ['En fabricación',inFab]
    ];
    if(unitsRows.length)table.push(['Unidades mostradas',fmtLocal(units)]);
    const body=table.map(([label,value])=>'| '+label+' | **'+value+'** |').join('\n');
    const refsFor=key=>rows.filter(r=>r.flags?.[key]).map(r=>r.ref).slice(0,6);
    const notes=[];
    const pRefs=refsFor('pendiente');
    const paRefs=refsFor('parcial');
    const cRefs=refsFor('completo');
    if(pRefs.length)notes.push('• **Pendientes:** '+pRefs.map(mdSafe).join(', ')+'.');
    if(paRefs.length)notes.push('• **Parciales:** '+paRefs.map(mdSafe).join(', ')+'.');
    if(cRefs.length)notes.push('• **Completos todavía visibles en Preparación:** '+cRefs.map(mdSafe).join(', ')+'. Conviene comprobar si corresponde mandarlos a Fabricación.');
    if(!notes.length&&inFab>0)notes.push('• No veo pedidos pendientes, parciales o completos que destaquen por estado en la vista actual.');
    const caveat=(pending+partial+complete+inFab)>rows.length?'\n\nNota: los indicadores no son excluyentes; una OT puede aparecer, por ejemplo, como **En fabricación** y **Parcial** a la vez.':'';
    return {handled:true,text:'**Preparación · revisión de pantalla**\n\n| Indicador visible | Pedidos |\n|---|---:|\n'+body+(notes.length?'\n\n**Para revisar primero**\n'+notes.join('\n'):'')+caveat};
  }
  function localModuleBasicAnswer(userText,mod,extra){
    const q=norm(userText);
    if(!q)return null;
    // Las preguntas abiertas sobre Gestión Taller requieren razonamiento del proveedor,
    // aunque contengan "qué módulos". El listado local queda para peticiones directas.
    if(/\b(gestion taller|programa|sistema)\b/.test(q)
       && /\b(explica|explicame|describe|descripcion|que es|para que sirve)\b/.test(q)
       && !/\b(este modulo|esta pantalla|modulo actual)\b/.test(q))return null;
    const asksWhere=/\b(que modulo|en que modulo|modulo actual|donde estoy|que pantalla)\b/.test(q);
    const asksModules=/\b(modulos disponibles|que modulos|a que modulos|donde puedes llevarme|modulos de gestion)\b/.test(q);
    const asksExplain=(/\b(explica|explicame|para que sirve|que puedo hacer)\b/.test(q)&&/\b(modulo|pantalla|aqui)\b/.test(q))||/acciones principales/.test(q);
    const asksActions=/\b(que acciones|acciones principales|que botones|botones disponibles|controles visibles|que controles)\b/.test(q);
    const asksGuide=/\b(guiame|guia|paso a paso|como empiezo|como uso este modulo)\b/.test(q)&&(/\b(modulo|pantalla|controles|aqui)\b/.test(q)||q.includes('paso a paso'));
    const asksReview=/\b(revisa|revisar)\b/.test(q)&&/\b(pantalla|visible|modulo)\b/.test(q)||/requiere atencion|necesita atencion/.test(q);
    if(!asksWhere&&!asksModules&&!asksExplain&&!asksActions&&!asksGuide&&!asksReview)return null;

    if(asksWhere)return {handled:true,text:'Estás en **'+mdSafe(extra?.modulo||mod.label||document.title||'Gestión Taller')+'**.'};
    if(asksModules){
      const body=MODULES.filter(m=>m.id!=='menu').map(m=>'• **'+mdSafe(m.label)+'**').join('\n');
      return {handled:true,text:'Puedo llevarte a estos módulos internos de Gestión Taller:\n\n'+body+'\n\nLos terminales, Apps operativas y Programas de Dirección quedan fuera de esta navegación.'};
    }

    const label=mdSafe(extra?.modulo||mod.label||document.title||'Módulo actual');
    const actions=localModuleActions(extra);
    const rules=localModuleRules(extra);
    if(asksGuide){
      const steps=LOCAL_MODULE_GUIDES[mod.id]||actions.slice(0,6).map(a=>'Usa **'+mdSafe(a)+'** cuando corresponda.');
      const body=steps.map((s,i)=>(i+1)+'. '+s).join('\n');
      return {handled:true,text:'**Guía rápida · '+label+'**\n\n'+body+'\n\nSi me dices la acción concreta que quieres hacer, puedo indicarte dónde está el control sin usar Groq cuando sea un dato o una navegación determinista.'};
    }
    if(asksReview){
      if(mod?.id==='preparacion'){
        const prepReview=localPreparationScreenReview();
        if(prepReview)return prepReview;
      }
      const entries=localSummaryEntries(extra);
      const attention=entries.filter(e=>typeof e.value==='number'&&Number(e.value)>0&&/agot|bajo|minimo|incid|deuda|pend|retras|error|averia|rotur|perdida|reposicion/.test(norm(e.label)));
      const use=(attention.length?attention:entries).slice(0,10);
      if(use.length){
        const body=use.map(e=>'| '+mdSafe(e.label)+' | **'+mdSafe(typeof e.value==='number'?fmtLocal(e.value):e.value)+'** |').join('\n');
        return {handled:true,text:'**Revisión local · '+label+'**\n\n| Dato | Valor |\n|---|---:|\n'+body+(attention.length?'\n\nEstos son los indicadores visibles que ahora mismo requieren más atención.':'')};
      }
      return {handled:true,text:'**'+label+'** está cargado. No encuentro un resumen numérico local para señalar incidencias automáticamente; puedo explicarte los controles visibles sin consumir Groq.'};
    }

    let out='**'+label+'**\n\n';
    if(extra?.modeloStock)out+='Modelo: **'+mdSafe(extra.modeloStock)+'**. ';
    if(extra?.apartadoActual)out+='Apartado actual: **'+mdSafe(extra.apartadoActual)+'**. ';
    if(extra?.empresaActiva?.nombre)out+='Empresa activa: **'+mdSafe(extra.empresaActiva.nombre)+'**. ';
    if(extra?.tipoStock)out+='Tipo: **'+mdSafe(extra.tipoStock)+'**. ';
    if(out.endsWith(' '))out+='\n\n';

    // Para "Explicar este módulo" usamos también la guía local incorporada. Así un módulo
    // que todavía no tenga proveedor de contexto propio (por ejemplo Preparación) puede
    // explicarse sin Groq y sin depender de que exista accionesVisibles.
    const guide=LOCAL_MODULE_GUIDES[mod.id]||[];
    if(asksExplain&&guide.length){
      out+='**Qué puedes hacer**\n'+guide.slice(0,6).map(s=>'• '+mdSafe(s)).join('\n');
      if(actions.length)out+='\n\n';
    }
    if(actions.length){
      out+=localActionsMarkdown(mod,actions);
    }else if(!guide.length){
      out+='Puedo guiarte con los controles que haya visibles en esta pantalla.';
    }
    if(rules.length)out+='\n\n**Reglas clave**\n'+rules.slice(0,4).map(r=>'• '+mdSafe(r)).join('\n');
    return {handled:true,text:out};
  }
  function localSummaryExactAnswer(userText,mod,extra){
    if(!extra||needsCentralReasoning(userText))return null;
    const q=norm(userText);
    if(!/\b(cuant[a-z0-9_-]*|total|hay|tengo|dime)\b/.test(q))return null;
    const entries=localSummaryEntries(extra);
    if(!entries.length)return null;
    const patterns=[
      [/\bagot/,/agot/],
      [/\bbajo minimo|\bminimo/,/bajo.*min|minimo/],
      [/\bmovimiento/,/movimiento/],
      [/\bmateriales?\b/,/^materiales?$|numero.*material|total.*material/],
      [/\bfisic/,/fisic/],
      [/\blibre/,/libre/],
      [/\breservas? activas?/,/reservas.*activas/],
      [/\breservad/,/^reservado$|cantidad.*reserv/],
      [/\bdeudas?/,/deuda/],
      [/\bincidenc/,/incidenc/],
      [/\bprestado.*otras|\bprestado/,/prestado.*otras|prestado/],
      [/\brecibido prestado/,/recibido.*prestado/],
      [/\breposicion/,/reposicion/],
      [/\boperarios?/,/operario/],
      [/\bherramientas?/,/herramienta/]
    ];
    for(const [qre,kre] of patterns){
      if(!qre.test(q))continue;
      const matches=entries.filter(e=>kre.test(norm(e.label)));
      if(matches.length){
        const e=matches[0];
        return {handled:true,text:'**'+mdSafe(e.label)+'** en **'+mdSafe(extra?.modulo||mod.label)+'**: **'+mdSafe(typeof e.value==='number'?fmtLocal(e.value):e.value)+'**.'};
      }
    }
    return null;
  }
  function exactOtReadOnlyAnswer(userText){
    const route=intentOf(userText);
    if(!route.ref||route.accion!=='consultar_ubicacion_ot'||needsCentralReasoning(userText))return null;
    const order=compactOrderRows(route.ref),flow=compactFlowRows(route.ref);
    const row=flow.rows.find(r=>otRefFromText(r.ref)===route.ref);
    const orderRow=order.rows.find(r=>otRefFromText(r.ref)===route.ref);
    if(!row&&!orderRow){
      return {handled:true,text:'No encuentro **'+route.ref+'** en los datos cargados aquí. Esto no confirma que no exista en Firestore. Hay que comprobar la sincronización del módulo correspondiente.'};
    }
    if(row&&row.flujo_verificado){
      const phases=[['Fabricación',row.FAB],['Pintura',row.PINT],['Almacén',row.ALM],['Entregado',row.ENT]].filter(p=>Number(p[1])>0);
      if(phases.length){
        return {handled:true,text:'**'+route.ref+'** · ubicación según el flujo disponible:\n\n'+phases.map(p=>'- **'+p[0]+'**: '+fmtLocal(p[1])+' unidades').join('\n')+'\n\nFuente: '+mdSafe(row.fuente_flujo)+'. Datos de lectura: comprueba la sincronización si acabas de mover la OT.'};
      }
    }
    return {handled:true,text:'**'+route.ref+'** aparece en los datos cargados, pero **su ubicación actual no está confirmada**. No hay cantidades positivas verificadas en Fabricación, Pintura, Almacén o Entregas. Esto no demuestra que esté fuera de Preparación. Comprueba su ficha y la sincronización del flujo.'};
  }

  // R42: inspección de las mismas claves de caché que utiliza el paquete de flujo.
  // No se infieren cantidades ni reservas a partir de formatos no documentados.
  function preparationReadOnlyR42(question){
    const q=norm(question),ref=otRefFromText(question);
    const asksPrep=/(preparac|recepc|material|reserva|adjudic|partida|prestam|pendient|recibid)/.test(q);
    if(!ref||!asksPrep)return null;
    const pkg=flowPackage();
    const normalizeRef=value=>otRefFromText(value)||norm(value);
    const entries=[];
    for(const [label,group] of [['Ficha de Preparación',pkg?.prepMeta],['Recepción de Preparación',pkg?.prepRecepcion]]){
      if(!group||typeof group!=='object')continue;
      for(const [key,raw] of Object.entries(group)){
        if(normalizeRef(key)!==ref)continue;
        const value=parseJson(raw,null);
        const present=raw!==undefined&&raw!==null&&raw!=='';
        // Los datos son potencialmente legacy o parciales; no ofrecer campos arbitrarios
        // ni números como saldos actuales.
        const blocked=!!(value&&typeof value==='object'&&
          (value.deleted||value.eliminado||value.eliminado_modulos||value.archived));
        entries.push({label,present,blocked});
      }
    }
    const flow=compactFlowRows(ref);
    const flowRow=flow.rows.find(r=>otRefFromText(r.ref)===ref);
    const lines=['**Consulta de Preparación · '+ref+'**'];
    if(!entries.length){
      lines.push('No hay una ficha de Preparación ni registro de recepción identificable en las cachés disponibles de esta sesión.');
    }else{
      for(const e of entries){
        lines.push('- '+e.label+': '+(e.blocked?'marcada como eliminada o archivada':e.present?'registro encontrado en caché':'sin contenido'));
      }
    }
    if(flowRow?.flujo_verificado){
      const active=[['Fabricación',flowRow.FAB],['Pintura',flowRow.PINT],['Almacén',flowRow.ALM],['Entregado',flowRow.ENT]]
        .filter(x=>Number(x[1])>0);
      if(active.length)lines.push('Flujo consultado: '+active.map(x=>x[0]+' '+fmtLocal(x[1])).join('; ')+' unidades. Fuente: '+mdSafe(flowRow.fuente_flujo||'flujo disponible')+'.');
    }
    lines.push('**Alcance:** lectura de cachés del navegador. Encontrar un registro no confirma que su recepción, adjudicación, reserva o deuda estén actualizadas en Firestore. No se ha calculado stock disponible ni modificado ningún dato.');
    return {handled:true,text:lines.join('\n\n')};
  }
  window.LDH_AI_PREPARACION_R42=Object.freeze({version:'R42',readOnly:true,
    query:preparationReadOnlyR42});


  // R43: diagnóstico cruzado SOLO LECTURA con origen y grado de certeza explícitos.
  // Ninguna operación aquí escribe en localStorage, Firestore ni ejecuta controles.
  function r43SafeQuantity(o,keys){
    for(const k of keys){
      const v=o?.[k];
      if(v===undefined||v===null||v==='')continue;
      const n=Number(String(v).replace(',','.'));
      if(Number.isFinite(n)&&n>=0)return n;
    }
    return null;
  }
  function r43RefMatches(v,reference){
    return !!reference&&otRefFromText(v)===reference;
  }
  function r43PreparationDetail(reference){
    const pkg=flowPackage();
    const group=pkg?.prepRecepcion||{};
    const found=Object.entries(group).find(([key])=>r43RefMatches(key,reference));
    if(!found)return {loaded:false,lines:[],reason:'No consta registro de recepción de esta OT en las cachés disponibles'};
    const data=parseJson(found[1],null);
    if(!Array.isArray(data))return {loaded:false,lines:[],reason:'El registro no tiene formato de líneas reconocido'};
    const rows=data.slice(0,35).map((line,i)=>{
      if(!line||typeof line!=='object')return {line:i+1,recognized:false};
      const requested=r43SafeQuantity(line,['qty_pedida','pedida','requested','qty','cantidad']);
      const received=r43SafeQuantity(line,['qty_recibida','recibida','received']);
      const applied=r43SafeQuantity(line,['aplicado_qty','stock_consumed_qty']);
      const unit=text(firstValue(line,['unit','unidad','unitBasis'],'')).slice(0,24);
      const linkedId=text(firstValue(line,['stockLinkId','linked_matId','stockMatId','materialId','matId'],'')).slice(0,90);
      const name=text(firstValue(line,['mat','material','name','nombre','materialName'],'')).slice(0,110);
      const valid=requested!==null&&received!==null&&received<=requested;
      return {line:i+1,name:name||'Línea '+(i+1),unit,linkedId:linkedId||null,
        requested,received,applied,remaining:valid?Math.max(0,requested-received):null,
        recognized:valid,warning:requested!==null&&received!==null&&received>requested?'Recibido mayor que pedido: comprobar datos':null};
    });
    return {loaded:true,lines:rows,total:data.length,partial:data.length>35};
  }
  function r43StockLinks(reference){
    const db=stockDb();
    const materials=new Map(db.materials.map(m=>[String(m.id||m.materialId),m]));
    const companies=new Map(db.companies.map(c=>[String(c.id),text(c.name||c.nombre||c.id)]));
    const out=[];
    for(const [kind,items] of [['reservas',db.reservations],['asignaciones',db.assignments]]){
      for(const x of items){
        if(!x||typeof x!=='object'||!activeStockUse(x))continue;
        const exact=firstValue(x,['ref','workRef','jobRef','reference','otRef','orderRef'],'');
        if(!r43RefMatches(exact,reference))continue;
        const id=text(firstValue(x,['materialId','matId','toMaterialId','idMaterial'],''));
        const material=materials.get(id);
        const qty=r43SafeQuantity(x,['qty','cantidad','units','unidades']);
        const unit=text(firstValue(x,['unit','unidad','unitBasis'],firstValue(material||{},['unit','unidad'],''))).slice(0,24);
        out.push({kind,material:text(firstValue(material||{},['name','nombre','material'],id||'Material sin identificar')).slice(0,100),
          company:companies.get(text(firstValue(x,['companyId','empresaId'],'') ))||'empresa sin resolver',
          qty,unit,status:text(firstValue(x,['status','estado'],'sin estado')).slice(0,35),
          materialId:id||null});
        if(out.length>=25)break;
      }
      if(out.length>=25)break;
    }
    return {available:db.materials.length>0,rows:out,limited:out.length>=25};
  }
  function r43OtAnswer(question){
    const reference=otRefFromText(question),q=norm(question);
    if(!reference)return null;
    if(!/(material|prepar|recepc|reserv|adjudic|prestam|deud|stock|falt|pendient|situacion|estado completo|resumen completo|informe|revis|consulta completa|todo el proceso)/.test(q))return null;
    if(/\b(asigna|adjudica|recibe|registra|modifica|elimina|borra|devuelve|presta|mueve)\b/.test(q)){
      return {handled:true,text:'**'+reference+'** · La IA R43 no puede ejecutar movimientos, recepciones, préstamos ni cambios de Stock. No se ha modificado ningún dato.'};
    }
    const prep=r43PreparationDetail(reference),stock=r43StockLinks(reference);
    // R44: contestar únicamente a la petición. No equiparar pendiente
    // de recepción con falta física, reserva, deuda o consumo.
    const missingIntent=/(falt|pendiente|sin recibir|queda.*recib|necesit.*material)/.test(q) &&
      !/(informe completo|resumen completo|todo el proceso|informe detallado|todos los material)/.test(q);
    if(missingIntent){
      if(!prep.loaded)return {handled:true,text:'**'+reference+' · material pendiente**\n\n'+
        'No puedo confirmar qué material falta: '+prep.reason+'.\n\n'+
        'No se ha consultado Firestore directamente ni se ha modificado ningún dato.'};
      const missing=prep.lines.filter(x=>x.recognized&&x.remaining>0);
      const unknown=prep.lines.filter(x=>!x.recognized);
      let body='**'+reference+' · materiales pendientes de recibir**\n\n';
      if(missing.length){
        body+=missing.map(x=>'- '+mdSafe(x.name)+': '+fmtLocal(x.remaining)+
          (x.unit?' '+mdSafe(x.unit):' (unidad no identificada)')).join('\n');
      }else{
        body+='No aparecen cantidades pendientes de recibir en las líneas reconocibles de esta ficha.';
      }
      if(unknown.length||prep.partial)body+='\n\nHay '+unknown.length+
        ' líneas cuyas cantidades no se han podido conciliar'+(prep.partial?' y más líneas fuera del límite de lectura':'')+'.';
      body+='\n\nFuente: registro de recepción de Preparación almacenado en caché. Esto indica únicamente material pendiente de recibir; no confirma falta de reserva, disponibilidad física ni deuda entre OT.';
      return {handled:true,text:body};
    }
    const order=compactOrderRows(reference).rows.find(x=>r43RefMatches(x.ref,reference));
    const flow=compactFlowRows(reference).rows.find(x=>r43RefMatches(x.ref,reference));
    let report='**Informe cruzado de OT · '+reference+'**\n\n';
    if(order)report+='**Agenda / OT:** '+mdSafe(order.descripcion||'Sin descripción')+(order.empresa?' · '+mdSafe(order.empresa):'')+(order.estado?' · estado registrado: '+mdSafe(order.estado):'')+'.\n\n';
    if(flow?.flujo_verificado){
      report+='**Flujo de unidades** ('+mdSafe(flow.fuente_flujo||'fuente no identificada')+'):\n'+
        [['Fabricación',flow.FAB],['Pintura',flow.PINT],['Almacén',flow.ALM],['Entregado',flow.ENT]]
          .filter(x=>Number(x[1])>0).map(x=>'- '+x[0]+': **'+fmtLocal(x[1])+'**').join('\n')+
        (Number(flow.FAB||0)+Number(flow.PINT||0)+Number(flow.ALM||0)+Number(flow.ENT||0)===0?'- Sin unidades positivas en fases verificables':'')+'\n\n';
    }else report+='**Flujo:** ubicación actual no confirmada en las fuentes cargadas.\n\n';
    if(prep.loaded){
      report+='**Preparación / recepción (caché, '+prep.total+' líneas):**\n';
      for(const l of prep.lines.slice(0,18)){
        report+='- '+mdSafe(l.name)+': ';
        if(l.recognized){
          report+='pedido: '+fmtLocal(l.requested)+'; recibido: '+fmtLocal(l.received)+'; pendiente de recibir: '+fmtLocal(l.remaining)+(l.unit?' '+mdSafe(l.unit):' (unidad sin confirmar)');
          if(l.applied!==null)report+='; aplicado registrado: '+fmtLocal(l.applied);
        }else report+='cantidades no conciliables'+(l.warning?' ('+l.warning+')':'');
        report+='\n';
      }
      if(prep.total>18)report+='- Hay más líneas; consulta la ficha del módulo para el detalle completo.\n';
      report+='\n**Advertencia:** pendiente de recibir NO equivale a pendiente de reservar ni a material necesario para terminar. Aplicado tampoco demuestra reserva vigente.\n\n';
    }else report+='**Preparación:** '+prep.reason+'.\n\n';
    if(stock.available&&stock.rows.length){
      report+='**Stock · vínculos explícitos por referencia (caché):**\n';
      for(const x of stock.rows.slice(0,16))report+='- '+mdSafe(x.kind)+' · '+mdSafe(x.material)+
        (x.qty!==null?': '+fmtLocal(x.qty)+(x.unit?' '+mdSafe(x.unit):' [unidad no identificada]'):' · cantidad no identificada')+
        ' · '+mdSafe(x.company)+' · '+mdSafe(x.status)+'\n';
      if(stock.rows.length>16)report+='- Hay más movimientos vinculados.\n';
      report+='\nNo se suman reservas con asignaciones, ni mm con barras, para evitar doble contabilización.\n\n';
    }else report+='**Stock:** '+(stock.available?'sin reservas/asignaciones identificables por referencia en esta caché':'sin catálogo de Stock disponible en esta sesión')+'.\n\n';
    report+='**Préstamos/deudas:** esta consulta no verifica saldos entre OT; no se debe deducir deuda a partir de un registro de recepción.\n\n';
    report+='**Origen:** cachés del navegador y paquete de flujo cargado (no consulta directa a Firestore). No se han modificado datos.';
    return {handled:true,text:report};
  }
  function r43SourceDiagnostic(question){
    const q=norm(question);
    if(!/(fuentes|sincronizacion|diagnostico|diagnosticar|cobertura)/.test(q)||
       !/(ia|asistente|datos|modulos|gestion taller|nube)/.test(q))return null;
    const home=homeSnapshot(),pkg=flowPackage(),st=stockDb(),ag=(home.miniAgenda||[]);
    const prep=Object.keys(pkg?.prepRecepcion||{}).length;
    const flow=compactFlowRows('fabricacion');
    const current=window.__LDH_AI_GLOBAL_MODULE__?.()||currentModule();
    const extra=window.__LDH_AI_GLOBAL_CONTEXT__?.(question);
    const txt='**Diagnóstico de fuentes · R43**\n\n'+
      '- Órdenes de trabajo: '+(home.cloudReady?'instantánea con indicador de nube cargada':'sin confirmación de sincronización cloud')+'; '+(home.orders||[]).length+' registros en caché.\n'+
      '- Preparación: '+prep+' fichas de recepción en el paquete disponible. La presencia no verifica reservas.\n'+
      '- Flujo: '+(flow.loaded?'paquete disponible':'sin paquete')+'; '+flow.total+' referencias procesables.\n'+
      '- Stock: '+st.materials.length+' materiales y '+st.stock.length+' filas en caché; no equivale a conciliación real.\n'+
      '- Agenda: '+ag.length+' entradas disponibles en instantánea.\n'+
      '- Módulo abierto: '+mdSafe(current.label)+'. Contexto propio: '+(extra&&!extra.error?'disponible':'sin proveedor verificable')+'.\n'+
      '- Catálogo: '+mdSafe(aiR41State.version||'no cargado')+' ('+mdSafe(aiR41State.status)+').\n\n'+
      '**Limitación:** esto diagnostica fuentes en esta pestaña; no acredita que Firestore esté actualizado ni verifica prestaciones de módulos no abiertos.';
    return {handled:true,text:txt};
  }
  function r43CurrentModuleAnswer(question){
    const q=norm(question),mod=window.__LDH_AI_GLOBAL_MODULE__?.()||currentModule();
    if(!/(resumen|estado|consulta|detalle|datos|revis)/.test(q)||
       !/(este modulo|modulo actual|esta pantalla|lo que hay aqui|datos de este modulo)/.test(q))return null;
    const ctx=window.__LDH_AI_GLOBAL_CONTEXT__?.(question);
    if(!ctx||ctx.error)return null;
    const sums=ctx.resumen&&typeof ctx.resumen==='object'?Object.entries(ctx.resumen)
      .filter(([,v])=>['number','string','boolean'].includes(typeof v)).slice(0,15):[];
    const title='**Resumen de '+mdSafe(ctx.modulo||mod.label)+' · datos de la pantalla**\n\n';
    const body=sums.map(([k,v])=>'- '+mdSafe(k)+': **'+mdSafe(v)+'**').join('\n');
    return {handled:true,text:title+(body||'El proveedor del módulo no ofrece un resumen numérico en esta sesión.')+
      '\n\nOrigen: proveedor de contexto del módulo abierto; no supone una lectura nueva de Firestore ni autoriza modificaciones.'};
  }
  window.LDH_AI_CONSULTAS_R43=Object.freeze({version:'R43',readOnly:true,
    queryOt:r43OtAnswer,diagnostico:r43SourceDiagnostic,moduloActual:r43CurrentModuleAnswer});

  // R43: descubrimiento de CONTROLES VISIBLES del módulo abierto, no de su código.
  // La huella guarda solo un número (sin texto de controles) en el navegador.
  function r43UiObserver(question){
    const q=norm(question);
    if(!/(botones|controles|nueva funcion|funciones nuevas|cambios del modulo|cambios de este modulo|detectar cambios|observador)/.test(q))return null;
    const mod=currentModule(),snap=visibleSnapshot();
    const controls=[...new Set((snap.botones_visibles||[]).map(x=>text(x).trim()).filter(Boolean))].slice(0,60);
    const meta=Array.from(document.querySelectorAll('meta[name^="ldh-"]'))
      .map(x=>text(x.name)+'='+text(x.content)).sort().slice(0,45);
    const seed=mod.id+'|'+meta.join('|')+'|'+controls.join('|');
    let hash=2166136261;
    for(let i=0;i<seed.length;i++)hash=Math.imul(hash^seed.charCodeAt(i),16777619)>>>0;
    const key='ldh_ai_ui_observer_r43_'+mod.id;
    let old=null;
    try{old=JSON.parse(localStorage.getItem(key)||'null')}catch(_){}
    const previous=Array.isArray(old?.controls)?old.controls:[];
    const added=controls.filter(x=>!previous.includes(x));
    const removed=previous.filter(x=>!controls.includes(x));
    const changed=!!old&&old.hash!==hash;
    const first=!old||!Array.isArray(old.controls);
    try{localStorage.setItem(key,JSON.stringify({hash,controls,at:new Date().toISOString()}))}catch(_){}
    const names=controls.slice(0,24).map(x=>'- '+mdSafe(x.slice(0,90))).join('\n');
    let assessment='';
    if(first)assessment='Primera lectura con lista comparativa; no puedo identificar novedades anteriores. Esta observación sirve como referencia para la siguiente.';
    else if(added.length||removed.length){
      assessment=(added.length?'**Controles que ahora aparecen:**\n'+added.slice(0,15).map(x=>'- '+mdSafe(x.slice(0,90))).join('\n')+'\n':'')+
        (removed.length?'**Controles que ya no están visibles:**\n'+removed.slice(0,15).map(x=>'- '+mdSafe(x.slice(0,90))).join('\n')+'\n':'');
    }else if(changed)assessment='Han cambiado metadatos o el orden de controles, pero no aparecen etiquetas añadidas ni retiradas.';
    else assessment='No hay diferencias entre los controles visibles de esta lectura y la anterior.';
    return {handled:true,text:'**Controles observados · '+mdSafe(mod.label)+' · R44**\n\n'+
      (names||'No se observan controles accesibles en este momento.')+
      '\n\n**Comparación:** '+assessment+
      '\n\nLos botones pueden cambiar por filtros, permisos o estado de la pantalla; una diferencia no certifica una nueva funcionalidad. No se ha ejecutado ninguna acción.'};
  }
  window.LDH_AI_OBSERVADOR_R43=Object.freeze({version:'R43',readOnly:true,consultar:r43UiObserver});



  // R45: respuestas locales específicas, sin prometer inspección del código ni ejecución.
  // Las observaciones guardadas son por navegador, módulo y lista visible.
  function r45ControlSnapshot(){
    const mod=currentModule(),snap=visibleSnapshot();
    const controls=[...new Set((snap.botones_visibles||[]).map(x=>text(x).trim()).filter(Boolean))].slice(0,60);
    return {mod,controls,at:new Date().toISOString()};
  }
  function r45Observe(){
    const now=r45ControlSnapshot(),key='ldh_ai_ui_observer_r45_'+now.mod.id;
    let old=null;
    try{old=JSON.parse(localStorage.getItem(key)||'null')}catch(_){}
    // Migrar una sola vez la referencia del observador anterior si existe.
    if(!old){
      try{const prev=JSON.parse(localStorage.getItem('ldh_ai_ui_observer_r43_'+now.mod.id)||'null');
        if(Array.isArray(prev?.controls))old={controls:prev.controls,at:prev.at||'',source:'R44'};
      }catch(_){}
    }
    const prior=Array.isArray(old?.controls)?old.controls:null;
    const added=prior?now.controls.filter(x=>!prior.includes(x)):[];
    const gone=prior?prior.filter(x=>!now.controls.includes(x)):[];
    try{
      const hist=Array.isArray(old?.history)?old.history.slice(-8):[];
      if(prior&&JSON.stringify(prior)!==JSON.stringify(now.controls))hist.push({at:old.at||'',controls:prior.slice(0,60)});
      localStorage.setItem(key,JSON.stringify({at:now.at,controls:now.controls,history:hist.slice(-8)}));
    }catch(_){}
    return {...now,prior,added,gone};
  }


  // R47: observación semántica y acotada por superficie activa. SOLO LECTURA.
  function r47Visible(el){
    if(!el||el.closest('#ldhFutureAiDock,.ldh-ai-global-dock,.ldh-ai-help-root,[aria-hidden="true"],[inert]'))return false;
    for(let x=el;x&&x.nodeType===1;x=x.parentElement){
      if(x.hidden||x.getAttribute('aria-hidden')==='true'||x.hasAttribute('inert'))return false;
      const cs=getComputedStyle(x);
      if(cs.display==='none'||cs.visibility==='hidden'||cs.visibility==='collapse')return false;
    }
    const r=el.getBoundingClientRect();
    return r.width>0&&r.height>0;
  }
  function r47Classify(label,el){
    const q=norm(label).replace(/^[✅✔⚠️🛒📋\s]+/gu,'').trim();
    const semantic=(el.getAttribute('role')||'').toLowerCase();
    const disabled=!!el.disabled||el.getAttribute('aria-disabled')==='true';
    const status=/^(sin reserva|sin stock libre|en fabricacion|recibido|pendiente|completo|parcial|agotado|bajo minimo|sin existencias|sin material)(?:\b|$)/.test(q)
      || /^\d[\d.,\s]*\s*(mm|uds?|unidades?|kg|l)\s+(?:asignad|reservad|recibid)/.test(q)
      || /\b\d[\d.,\s]*\s*(mm|uds?|unidades?|kg|l)\s+(?:asignad|reservad|recibid)/.test(q);
    if(status)return {type:'estado',reason:disabled?'texto de estado; control deshabilitado':'texto de estado; interacción no comprobada'};
    if(/^(ok|confirmado|validado)$/.test(q))return {type:'indeterminado',reason:'etiqueta ambigua; requiere verificación'};
    if(el.matches('a[href]')||/^(?:volver|menu|inicio|atras|abrir|ir a|pedidos individuales|compras conjuntas|historico conjunto)(?:\b|$)/.test(q)
       ||/^(?:cancelar|cerrar)$/.test(q)||/^[←↩]/.test(label))return {type:'navegacion',reason:'enlace o cambio de vista'};
    if(/^[✕×＋+]$/.test(label.trim()))return {type:'indeterminado',reason:'icono sin nombre funcional accesible'};
    if(semantic==='status'||semantic==='progressbar')return {type:'estado',reason:'atributo semántico de estado'};
    if(disabled)return {type:'indeterminado',reason:'control deshabilitado; acción no verificada'};
    return {type:'accion',reason:'control interactivo aparente; ejecución no verificada'};
  }
  function r47ActiveSurface(){
    // Los diálogos dominan al resto de la página; no atribuir controles del fondo al diálogo.
    const sel='dialog[open],[role="dialog"],[aria-modal="true"],.modal.show,.modal[style*="display: block"],.modal[style*="display:block"],.modal-overlay,.modal-backdrop-content,.dialog.open,[class*="modal"][class*="active"],[id*="modal"][style*="display: block"]';
    const nodes=[...document.querySelectorAll(sel)].filter(r47Visible)
      .filter(x=>x.querySelector('button,[role="button"],input[type="button"],a[href]'));
    const nested=nodes.filter(x=>!nodes.some(y=>y!==x&&x.contains(y)));
    const rank=el=>{
      const z=Number.parseInt(getComputedStyle(el).zIndex,10);
      const area=el.getBoundingClientRect();
      return (Number.isFinite(z)?z:0)*100000 + Math.min(99999,area.width*area.height/100);
    };
    nested.sort((x,y)=>rank(y)-rank(x));
    const el=nested[0]||null;
    if(!el)return {root:document.body,dialog:false,name:''};
    const heading=[...el.querySelectorAll('h1,h2,h3,h4,[role="heading"]')]
      .filter(r47Visible).map(x=>String(x.textContent||'').trim()).find(Boolean);
    return {root:el,dialog:true,name:(heading||el.getAttribute('aria-label')||'Diálogo activo').slice(0,70)};
  }
  function r47DetermineScreen(mod,items,surface){
    if(surface.dialog){
      const ident=norm(surface.name).replace(/[^a-z0-9]+/g,'_').slice(0,36)||'dialogo';
      return {id:'dialogo_'+ident,name:'Diálogo activo: '+surface.name,confidence:'alta (superficie)'};
    }
    if(mod.id!=='preparacion')return {id:'vista_general',name:'Vista visible del módulo',confidence:'limitada'};
    const a=items.filter(x=>x.type==='accion').map(x=>norm(x.label));
    const has=t=>a.some(x=>x.includes(t));
    const hasIndividual=has('marcar todo pedido')||has('marcar como pedido')||has('copiar a compras')||has('adjudicar');
    const hasCombined=has('confirmar y copiar a compras')||has('recibir compra')||has('guardar y anadir');
    // Si coexisten controles de ámbitos diferentes, no inventar pantalla activa.
    if(hasIndividual&&hasCombined)return {id:'vista_mixta',name:'Vista mixta / contenido de varias secciones',confidence:'no determinada'};
    if(hasIndividual)return {id:'ficha_individual',name:'Ficha individual de Preparación',confidence:'orientativa'};
    if(hasCombined)return {id:'compras_conjuntas',name:'Compras conjuntas',confidence:'orientativa'};
    const labels=items.map(x=>norm(x.label));
    if(labels.some(x=>/pedidos individuales|compras conjuntas|historico conjunto/.test(x)))
      return {id:'listado',name:'Listado de Preparación',confidence:'orientativa'};
    return {id:'vista_no_identificada',name:'Vista de Preparación no identificada',confidence:'no determinada'};
  }
  function r47Snapshot(){
    const mod=currentModule(),surface=r47ActiveSurface(),seen=new Set(),items=[];
    const elements=[...surface.root.querySelectorAll('button,[role="button"],input[type="button"],input[type="submit"],a[href]')];
    for(const el of elements){
      if(!r47Visible(el))continue;
      const label=visibleControlText(el).slice(0,120);
      if(!label||seen.has(label))continue;
      seen.add(label);
      const detail=r47Classify(label,el);
      items.push({label,type:detail.type,reason:detail.reason,disabled:!!el.disabled||el.getAttribute('aria-disabled')==='true'});
      if(items.length>=80)break;
    }
    return {mod,screen:r47DetermineScreen(mod,items,surface),items,at:new Date().toISOString(),dialog:surface.dialog};
  }
  function r47Inventory(){
    const now=r47Snapshot(),key='ldh_ai_ui_inventory_r47_'+now.mod.id;
    let db={screens:{},lastScreen:null};
    try{
      const v=JSON.parse(localStorage.getItem(key)||'null');
      if(v&&v.screens&&typeof v.screens==='object')db=v;
    }catch(_){}
    const prior=db.screens[now.screen.id];
    const previous=Array.isArray(prior?.items)?prior.items:null;
    const a=new Set((previous||[]).map(x=>x.label)),b=new Set(now.items.map(x=>x.label));
    const added=previous?now.items.filter(x=>!a.has(x.label)):[];
    const missing=previous?previous.filter(x=>!b.has(x.label)):[];
    const priorScreen=db.lastScreen;
    const hist=Array.isArray(prior?.history)?prior.history.slice(-6):[];
    if(previous&&(added.length||missing.length))hist.push({at:prior.at,items:previous.slice(0,80)});
    db.screens[now.screen.id]={name:now.screen.name,items:now.items,history:hist.slice(-7),at:now.at};
    db.lastScreen=now.screen.id;
    // Limitar almacenamiento: 15 pantallas por módulo.
    const screens=Object.entries(db.screens).sort((x,y)=>String(y[1].at||'').localeCompare(String(x[1].at||'')));
    db.screens=Object.fromEntries(screens.slice(0,15));
    try{localStorage.setItem(key,JSON.stringify(db))}catch(_){}
    return {...now,previous,added,missing,priorScreen,screens:Object.values(db.screens).map(x=>({name:x.name,count:x.items.length}))};
  }
  function r47ObserveAnswer(){
    const o=r47Inventory();
    const format=arr=>arr.slice(0,26).map(x=>'- '+mdSafe(x.label)+' ('+
      ({accion:'acción aparente',navegacion:'navegación',estado:'indicador de estado',indeterminado:'por verificar'}[x.type]||'sin clasificar')+')').join('\n');
    let diff='Primera observación de esta vista; se ha guardado una referencia independiente.';
    if(o.previous)diff=o.added.length||o.missing.length?
      (o.added.length?'**Ahora visibles en esta vista:**\n'+format(o.added)+'\n\n':'')+
      (o.missing.length?'**No visibles en esta vista:**\n'+format(o.missing):''):
      'No hay diferencias respecto a la última observación de esta misma vista.';
    else if(o.priorScreen&&o.priorScreen!==o.screen.id)diff+=' Los controles de la vista anterior se conservan y no se marcan como eliminados.';
    return '**Inventario visual · '+mdSafe(o.mod.label)+' · R47**\n\n'+
      '**Vista:** '+mdSafe(o.screen.name)+' · Identificación '+mdSafe(o.screen.confidence)+'.\n\n'+diff+
      '\n\n**Acciones aparentes:**\n'+(format(o.items.filter(x=>x.type==='accion'))||'Ninguna identificada.')+
      '\n\n**Navegación:**\n'+(format(o.items.filter(x=>x.type==='navegacion'))||'Ninguna identificada.')+
      '\n\n**Estados y elementos por verificar:**\n'+(format(o.items.filter(x=>x.type==='estado'||x.type==='indeterminado'))||'Ninguno identificado.')+
      '\n\n**Inventario por pantalla:** '+o.screens.map(x=>mdSafe(x.name)+' ('+x.count+')').join('; ')+
      '.\n\nSolo lectura; no se han ejecutado controles ni verificado funciones. Si hay varias secciones simultáneamente visibles, se indica como vista mixta en lugar de atribuirlas a una ficha concreta.';
  }
  // Alias de compatibilidad: el observador R46 no modifica módulos.
  window.LDH_AI_R46=Object.freeze({version:'R46',readOnly:true,observe:r47Inventory,snapshot:r47Snapshot});
  window.LDH_AI_R47=Object.freeze({version:'R47',readOnly:true,observe:r47Inventory,snapshot:r47Snapshot});


  // R48: el catálogo global no depende del DOM ni de la pantalla abierta.
  // Un inventario de funciones no equivale a un conector de datos ni a autorización.
  const R48_MODULE_ALIASES={
    calculo:['calculo','perfiles','barras'],preparacion:['preparacion','recepcion','compras conjuntas'],
    stock:['stock','existencias','almacen de materiales'],fabricacion:['fabricacion','fabricar'],
    agenda:['agenda diaria','agenda'],almacen:['almacen','entregas'],
    pintura:['calculo de pintura','pintura','cabina'],herramientas:['gestion de herramientas','herramientas','dotaciones'],
    nesting:['nesting','chapas','optimizador de chapas'],
    nesting_chapas:['nesting','chapas','optimizador de chapas'],
    ferreteria:['ferreteria'],tableros:['tableros'],configuracion:['configuracion','conceptos'],
    ubicaciones:['ubicaciones','empresas'],pedido_material:['pedido material']
  };
  function r48CatalogModule(q){
    const byId=new Map(aiCapabilitySnapshot().map(m=>[m.moduleId,m]));
    const aliases=Object.entries(R48_MODULE_ALIASES);
    const found=[];
    for(const [id,terms] of aliases){
      if(!byId.has(id))continue;
      const matches=[id.replace(/_/g,' '),...terms].filter(t=>q.includes(norm(t)));
      if(matches.length)found.push({id,len:Math.max(...matches.map(t=>t.length))});
    }
    found.sort((a,b)=>b.len-a.len);
    const best=found[0];
    return best?byId.get(best.id):null;
  }
  function r48GlobalCapabilityAnswer(question){
    const q=norm(question);
    const direct=/(?:que|cuales|dime|explica|describe|enumera|lista|muestra|sabes).{0,70}(?:hace|funciones|operaciones|capacidades|permite|conoces|puedes hacer|sirve)/.test(q)
      ||/(?:funciones|operaciones|capacidades|para que sirve|como funciona).{0,80}(?:modulo|preparacion|stock|fabricacion|agenda|almacen|herramientas|pintura|nesting|chapa|ferreteria|tableros|calculo|configuracion)/.test(q)
      ||/(?:catalogo|inventario).{0,35}(?:global|modulos|funciones|sistema)/.test(q)
      ||/(?:que sabes|que conoces).{0,70}(?:modulos|preparacion|stock|fabricacion|agenda|almacen|herramientas)/.test(q);
    if(!direct)return null;
    // Consultas de cambios visuales siguen siendo una herramienta separada y explícita.
    if(/(?:controles nuevos|botones nuevos|observacion anterior|observador visual|visibles en pantalla)/.test(q))return null;
    // Si se pide una cifra/estado actual, no contestar un catálogo como si fuesen datos reales.
    if(/(?:cuantos|cuantas|cantidad|total|ahora|hoy|actualmente|pendientes de recibir|fisico|reservado|libre|deuda de la ot)/.test(q))return null;
    const modules=aiCapabilitySnapshot();
    const m=r48CatalogModule(q);
    const title=x=>MODULES.find(y=>y.id===x.moduleId)?.label||({
      nesting_chapas:'Nesting de Chapas',fabricacion_personal:'Personal y horas de Fabricación'
    }[x.moduleId]||x.moduleId);
    const line=o=>'- '+mdSafe(o.label)+' — '+(o.status==='pendiente'?'pendiente de integración':'declarada')+
      (o.mode==='escritura'?' · ejecución por IA no habilitada':' · consulta requiere fuente verificada');
    const intro='**Catálogo global de Gestión Taller · IA R48**\n\n'+
      'Accesible desde cualquier módulo. Fuente: catálogo '+mdSafe(aiR41State.version||'no cargado')+
      ' ('+mdSafe(aiR41State.status)+'). No es una auditoría del código ni una lectura nueva de la nube.\n\n';
    if(m){
      return intro+'**'+mdSafe(title(m))+'**\n\n'+
        (m.operations.length?m.operations.map(line).join('\n'):'Sin operaciones documentadas.')+
        '\n\n**Estado de conexión:** funciones conocidas por catálogo; el acceso a datos actuales requiere un lector autorizado y sincronización comprobada. Ninguna operación se activa por estar catalogada.';
    }
    const rows=modules.filter(x=>x.operations.length).map(x=>'- **'+mdSafe(title(x))+'**: '+
      x.operations.filter(o=>o.status==='declarada').length+' declaradas, '+
      x.operations.filter(o=>o.status==='pendiente').length+' pendientes.');
    return intro+rows.join('\n')+
      '\n\nPuedes preguntar desde cualquier pantalla «¿Qué funciones tiene Stock?» o «¿Qué hace Preparación?». El observador visual queda como diagnóstico opcional.';
  }
  function r48GlobalSourcesAnswer(question){
    const q=norm(question);
    if(!/(?:datos|informacion|consultas|acceso|fuentes|conectad|sincroniz|tiempo real|nube)/.test(q)||
       !/(?:modulos|cualquier modulo|todos los modulos|ia global|asistente|entre modulos|desde cualquier pantalla|firestore)/.test(q))return null;
    const sources=homeSnapshot(),pkg=flowPackage(),stock=stockDb();
    const readable=Object.keys(pkg?.prepRecepcion||{}).length;
    return '**Cobertura de datos de la IA global · R48**\n\n'+
      '- **Catálogo funcional:** '+mdSafe(aiR41State.version||'no cargado')+' ('+mdSafe(aiR41State.status)+'), disponible desde cualquier pantalla.\n'+
      '- **OT/Agenda:** '+(sources.cloudReady?'instantánea marcada como nube cargada':'sin confirmación de nube cargada')+'; '+(sources.orders||[]).length+' registros en caché.\n'+
      '- **Preparación:** '+readable+' fichas de recepción en paquete local; no confirma reservas.\n'+
      '- **Flujo:** '+(pkg?'paquete accesible':'sin paquete disponible')+'; la fase requiere verificación de unidades.\n'+
      '- **Stock:** '+stock.materials.length+' materiales y '+stock.stock.length+' filas accesibles en caché; no equivale a existencias actuales conciliadas.\n'+
      '- **Herramientas y otros módulos:** sin acceso cruzado a datos reales certificado por esta consulta.\n\n'+
      '**Limitación:** el catálogo sí es global; las fuentes disponibles son instantáneas de navegador. No hay lectura directa y autenticada de Firestore ni garantía de actualidad desde cualquier módulo. No se ejecuta ninguna modificación.';
  }
  window.LDH_AI_R48=Object.freeze({version:'R48',readOnly:true,globalCatalog:r48GlobalCapabilityAnswer,sourceStatus:r48GlobalSourcesAnswer});


  // R49: lecturas puntuales DESDE SERVIDOR; ningún getDoc() con fallback a caché.
  // Los dos proyectos, documentos y formatos son los ya publicados por Gestión Taller.
  const R49_PROJECTS=Object.freeze({
    flujo:Object.freeze({apiKey:'AIzaSyDXKRAam6e8dlHFajtzMNueIo2hUMW-Gkg',authDomain:'gestion-taller-v2.firebaseapp.com',projectId:'gestion-taller-v2',appId:'1:888590823508:web:6dfd420a3e7ac17d647dc1'}),
    stock:Object.freeze({apiKey:'AIzaSyBxTFd-DpvcohDVNOx2UqIOY-4BjJ212RA',authDomain:'gestion-taller-stock.firebaseapp.com',projectId:'gestion-taller-stock',appId:'1:164944519480:web:bfa9173d22f88a3b56e1cd'}),
    ordenes:Object.freeze({apiKey:'AIzaSyDGIfICSG_KE6QzmKHj3CzgvYeHaUcgARo',authDomain:'gestion-taller-2a439.firebaseapp.com',projectId:'gestion-taller-2a439',appId:'1:498579673950:web:eb626781a5b509957db5cf'})
  });
  let r49Sdk=null;
  async function r49SdkLoad(){
    if(!r49Sdk)r49Sdk=Promise.all([
      import('https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js')
    ]).then(([app,auth,fs])=>({app,auth,fs})).catch(e=>{r49Sdk=null;throw e;});
    return r49Sdk;
  }
  function r49Deadline(p,ms=11000){
    let timer;
    return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('timeout de lectura de servidor')),ms);})])
      .finally(()=>clearTimeout(timer));
  }
  async function r49Db(kind){
    const sdk=await r49Deadline(r49SdkLoad()),cfg=R49_PROJECTS[kind];
    if(!cfg)throw Error('Fuente desconocida');
    const name='ldh-ai-r49-read-'+kind;
    const app=sdk.app.getApps().find(x=>x.options?.projectId===cfg.projectId)||sdk.app.initializeApp(cfg,name);
    const auth=sdk.auth.getAuth(app);
    // La autorización real depende de las reglas existentes; no se modifican.
    if(!auth.currentUser){
      await r49Deadline(new Promise((resolve,reject)=>{
        const unsub=sdk.auth.onAuthStateChanged(auth,user=>{if(user){unsub();resolve();}},reject);
        // Mismo mecanismo de autenticación anónima ya usado por el Index.
        sdk.auth.signInAnonymously(auth).catch(reject);
      }),6500);
    }
    return {fs:sdk.fs,db:sdk.fs.getFirestore(app)};
  }
  async function r49ServerDoc(kind,id){
    const {fs,db}=await r49Db(kind);
    const snap=await r49Deadline(fs.getDocFromServer(fs.doc(db,'taller_data',id)));
    if(!snap.exists())throw Error('No existe documento publicado: '+kind+'/'+id);
    return {data:snap.data()||{},source:kind+'/'+id,fromServer:true,readAt:new Date().toISOString()};
  }
  function r49SourceLine(result){
    const d=result?.data||{};
    const t=d.updatedAtISO||d.updatedAt||d.timestamp||d.lastUpdated||'no declarado';
    const stamp=typeof t==='string'?t:(typeof t?.toDate==='function'?t.toDate().toISOString():'no declarado');
    return 'Fuente: Firestore '+result.source+' · lectura de servidor '+result.readAt+' · última publicación declarada '+mdSafe(stamp)+'.';
  }
  async function r49StockPublished(){
    const meta=await r49ServerDoc('stock','stock');
    const n=Number(meta.data.totalChunks);
    if(!Number.isInteger(n)||n<1||n>30)throw Error('El formato de Stock publicado no es compatible o supera el límite seguro');
    const {fs,db}=await r49Db('stock');
    const chunks=await r49Deadline(Promise.all(Array.from({length:n},(_,i)=>
      fs.getDocFromServer(fs.doc(db,'taller_data','stock','chunks',String(i))))),17000);
    if(chunks.some(x=>!x.exists()||typeof x.data()?.part!=='string'))throw Error('Publicación de Stock incompleta: faltan fragmentos');
    const joined=chunks.map(x=>x.data().part).join('');
    const obj=JSON.parse(joined);
    if(obj.schema!=='ldh_stock_chunked_v2_full'||typeof obj.ldh_v2_company_stock_v1!=='string')
      throw Error('Esquema de Stock publicado no reconocido');
    const data=JSON.parse(obj.ldh_v2_company_stock_v1);
    if(!Array.isArray(data.materials)||!Array.isArray(data.stock))throw Error('Stock no contiene materiales y existencias verificables');
    return {data,meta,updatedAt:obj.updatedAt||'',size:joined.length};
  }

  // R50: búsqueda por medidas, con respuestas legibles para operarios.
  function r50Dim(textValue){
    const m=norm(textValue).match(/(?:^|[^0-9])(\d{1,4})\s*(?:x|×|\*)\s*(\d{1,4})(?:\s*(?:x|×|\*)\s*(\d{1,4}))?(?!\d)/i);
    return m?[m[1],m[2],m[3]].filter(Boolean):null;
  }
  function r50MaterialCandidates(query,db){
    const needle=norm(query),dims=r50Dim(query);
    const companyTokens=(db.companies||[]).map(c=>({id:String(c.id),name:String(c.name||c.nombre||'')}))
      .filter(c=>c.name&&needle.includes(norm(c.name)));
    const materials=new Map((db.materials||[]).map(m=>[String(m.id),m]));
    const companies=new Map((db.companies||[]).map(c=>[String(c.id),String(c.name||c.nombre||c.id)]));
    const generic=new Set(['cuantas','cuantos','cuanto','hay','tenemos','quedan','disponibles','libres','libre','reservadas','reservados','reservado','stock','material','materiales','barras','barra','perfiles','perfil','tubo','tubos','pletina','pletinas','cantidad','cuenta','fisicas','fisico','reservado','cual','para','empresa','quiero','saber','actualmente','falta','cuanto','del','los','las','una','unas','unos','que','de','en','y','por','sin','con']);
    const words=needle.replace(/\d+\s*[x×*]\s*\d+(?:\s*[x×*]\s*\d+)?/g,' ')
      .split(/[^a-z0-9]+/).filter(x=>x.length>=3&&!generic.has(x)&&!companyTokens.some(c=>norm(c.name).includes(x)));
    const matches=(db.stock||[]).map(row=>{
      const mat=materials.get(String(row.materialId))||{};
      const name=String(mat.name||mat.nombre||row.name||'');
      const company=companies.get(String(row.companyId))||String(row.companyId||'');
      const normName=norm(name);
      const numberParts=normName.match(/\d+/g)||[];
      const dimensionOk=!!dims&&dims.every((part,i)=>numberParts[i]===part)||
        !!dims&&new RegExp('(^|\\D)'+dims.join('\\s*[^\\d]{0,4}\\s*')+'(\\D|$)').test(normName);
      // Una coincidencia dimensional por sí sola ya permite mostrar candidatos, no elegir uno arbitrariamente.
      const wordHits=words.filter(w=>normName.includes(w)).length;
      const companyOk=!companyTokens.length||companyTokens.some(c=>c.id===String(row.companyId));
      return {row,mat,name,company,score:(dimensionOk?20:0)+wordHits*3,match:(dims?dimensionOk:wordHits>0)&&companyOk};
    }).filter(x=>x.match);
    matches.sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
    return matches.slice(0,24);
  }
  function r49StockResponse(query,published){
    const db=published.data,matches=r50MaterialCandidates(query,db);
    const date=published.meta?.data?.updatedAtISO||published.updatedAt||'';
    const when=date?'Última publicación de Stock: '+mdSafe(String(date).slice(0,25))+'. ':'';
    const note='\n\n'+when+'He consultado Firestore para esta pregunta. Si un equipo tiene movimientos sin sincronizar, las cifras pueden cambiar.';
    if(!matches.length)return 'No encuentro un material que coincida claramente con esa descripción en el Stock publicado. ¿Me dices el tipo de perfil o su medida exacta?'+note;
    const fmt=(item)=>{
      const {row,mat,name,company}=item;
      const unit=String(mat.unit||mat.unidad||row.unit||'unidades');
      const phys=r43SafeQuantity(row,['physical','qty','cantidad','stock','actual']);
      const reserved=r43SafeQuantity(row,['reserved']);
      const assigned=r43SafeQuantity(row,['assigned']);
      const free=r43SafeQuantity(row,['free']);
      return '**'+mdSafe(name)+'** ('+mdSafe(company)+'):\n'+
        '- Físico: '+(phys===null?'sin cantidad confirmada':fmtLocal(phys)+' '+mdSafe(unit))+'\n'+
        '- Reservado: '+(reserved===null?'sin saldo confirmado':fmtLocal(reserved)+' '+mdSafe(unit))+'\n'+
        '- Libre: '+(free===null?'sin saldo confirmado':fmtLocal(free)+' '+mdSafe(unit));
    };
    if(matches.length===1)return 'He encontrado este material:\n\n'+fmt(matches[0])+
      (r43SafeQuantity(matches[0].row,['free'])===null?'\n\nNo calculo las barras libres porque el saldo no está declarado expresamente.':'')+note;
    if(matches.length<=5){
      return 'He encontrado '+matches.length+' existencias que encajan con lo que pides. Te las separo para no mezclar tipos de hierro ni empresas:\n\n'+
        matches.map(fmt).join('\n\n')+note;
    }
    const short=matches.slice(0,8).map(x=>'- '+mdSafe(x.name)+' · '+mdSafe(x.company)).join('\n');
    return 'Hay varios materiales que coinciden y no quiero darte una cantidad equivocada:\n\n'+short+
      (matches.length>8?'\n- Y otras coincidencias.':'')+
      '\n\n¿Te refieres a hierro negro o galvanizado, y de qué empresa?'+note;
  }
  async function r49PreparationResponse(query){
    const ref=otRefFromText(query);
    const src=await r49ServerDoc('flujo','preparacion');
    const data=src.data?.data;
    if(!data||typeof data!=='object')return '**Preparación · servidor**\n\n'+r49SourceLine(src)+'\n\nEl documento no contiene la estructura de recepción reconocida; no puedo calcular cantidades.';
    if(!ref)return '**Preparación · servidor**\n\n'+r49SourceLine(src)+'\n\nDocumento leído correctamente. Para consultar materiales pendientes, indica una referencia de OT concreta.';
    const found=Object.entries(data).find(([key])=>key.startsWith('prep_recepcion_')&&r43RefMatches(key.slice(15),ref));
    if(!found)return '**'+ref+' · Preparación**\n\n'+r49SourceLine(src)+'\n\nNo aparece un registro de recepción asociado a esta referencia en el documento consultado. Esto no demuestra que la OT no exista.';
    const lines=parseJson(found[1],null);
    if(!Array.isArray(lines))return '**'+ref+' · Preparación**\n\n'+r49SourceLine(src)+'\n\nFormato de recepción no reconocido; no se deducen cantidades.';
    const all=lines.map((x,i)=>{
      const wanted=r43SafeQuantity(x,['qty_pedida','pedida','requested','qty','cantidad']);
      const got=r43SafeQuantity(x,['qty_recibida','recibida','received']);
      return {name:String(firstValue(x,['mat','material','name','nombre','materialName'],'Partida '+(i+1))),unit:String(firstValue(x,['unit','unidad','unitBasis'],'')),wanted,got,
        missing:wanted!==null&&got!==null&&got<=wanted?wanted-got:null};
    });
    const missing=all.filter(x=>x.missing>0);
    const unresolved=all.filter(x=>x.missing===null);
    return '**'+ref+' · materiales pendientes de recibir (servidor)**\n\n'+r49SourceLine(src)+'\n\n'+
      (missing.length?missing.slice(0,25).map(x=>'- '+mdSafe(x.name)+': **'+fmtLocal(x.missing)+'** '+mdSafe(x.unit)).join('\n'):
        'No se identifican pendientes positivos en las partidas con cantidades válidas.')+
      (unresolved.length?'\n\n'+unresolved.length+' partidas con cantidades no conciliables.':'')+
      '\n\nEsto solo confirma lo pendiente de **recepción** en el documento publicado; no acredita reservas, stock físico, deuda ni modificaciones locales aún sin publicar.';
  }
  function r49IsOperational(question){
    const q=norm(question);
    const ref=otRefFromText(question);
    if(/(?:que|cuales|como).{0,50}(?:funciones|capacidades|hace|funciona|sirve)|catalogo|version|observador|controles nuevos|botones nuevos/.test(q))return false;
    if(/(?:comprueba|comprobar|verifica|verificar|diagnostica|diagnosticar|prueba|probar|estado|conexion|conexiones).{0,48}(?:conexion|firestore|nube|servidor)|datos en tiempo real/.test(q))return true;
    if(ref&&/(material|falt|pendient|recib|reserv|adjudic|stock|fabric|fase|almacen|entreg|pint|prestam|deud|estado)/.test(q))return true;
    return /(?:cuanto|cuantos|cuantas|cuantos|cuantas|cantidad|existencias|fisico|reservad|libre|stock real|actualmente|ahora mismo|en este momento|que trabajos|que ot|pendientes de|deudas|prestamos|horas de fabricacion|herramientas prestadas)/.test(q)
      &&/(stock|material|barra|perfil|pletina|chapa|pintura|ferreteria|ot\b|orden|trabaj|agenda|fabric|almacen|entrega|herramienta|empresa|prestam|reserv|recib)/.test(q);
  }
  async function r49LiveAnswer(question){
    const q=norm(question),ref=otRefFromText(question);
    const diag=/(?:comprueba|comprobar|verifica|verificar|diagnostica|diagnosticar|prueba|probar|estado|conexion|conexiones).{0,48}(?:conexion|firestore|nube|servidor)|datos en tiempo real/.test(q);
    try{
      if(diag){
        const ids=[['flujo','preparacion'],['flujo','fabricacion'],['stock','stock']];
        const rows=await Promise.all(ids.map(async ([kind,id])=>{
          try{const d=await r49ServerDoc(kind,id);return '- '+r49SourceLine(d)+' · **accesible**';}
          catch(e){return '- '+kind+'/'+id+': **no verificable** ('+mdSafe(String(e.code||e.message||e).slice(0,120))+')';}
        }));
        return '**He comprobado las conexiones con Firestore.**\n\n'+rows.join('\n')+
          '\n\nSe ha solicitado lectura desde servidor, nunca desde caché. No garantiza que otros equipos hayan publicado sus cambios ni que las reservas estén conciliadas.';
      }
      if(ref&&/(pendient|falt|sin recibir|recib|material|prepar)/.test(q))
        return await r49PreparationResponse(question);
      if(/stock|barra|perfil|pletina|chapa|existencias|reservad|fisico|libre|material disponible/.test(q))
        return r49StockResponse(question,await r49StockPublished());
      if(ref&&/(fabric|fase|almacen|entreg|pint|estado)/.test(q)){
        const d=await r49ServerDoc('flujo','fabricacion');
        return '**'+ref+' · consulta de fases**\n\n'+r49SourceLine(d)+
          '\n\nLa lectura del documento de Fabricación se ha realizado desde servidor, pero la atribución de unidades por fase aún requiere validar el esquema y sus parciales. No asigno una fase por una instantánea antigua.';
      }
      return '**Consulta operativa · IA R49**\n\nPara este tipo de dato todavía no existe un adaptador de lectura de servidor y conciliación validado. No se utilizará la instantánea local para afirmar el estado actual. No se ha modificado nada.';
    }catch(e){
      return '**Dato actual no verificable · IA R49**\n\nNo he podido completar una lectura desde Firestore: '+
        mdSafe(String(e.code||e.message||e).slice(0,180))+
        '.\n\n**No usaré caché como sustituto ni inventaré cantidades.** Revisa conexión, permisos y estado de sincronización. No se ha modificado ningún dato.';
    }
  }
  window.LDH_AI_R49=Object.freeze({version:'R49',readOnly:true,isOperational:r49IsOperational,live:r49LiveAnswer});


  // R50: guía común de uso, incluso para una persona nueva y desde otro módulo.
  const R50_GUIDES={
    preparacion:{purpose:'En Preparación se comprueba lo pedido, se reciben materiales y se organizan las partidas antes de fabricar.',
      steps:['Busca la OT o la compra conjunta correspondiente.','Comprueba lo pedido y lo que realmente se ha recibido.','Si utilizas Stock común, verifica primero que existe material libre suficiente.','Revisa las partidas y sus reservas antes de enviar el trabajo a Fabricación.'],
      caution:'No marques como recibido material que aún no ha llegado. Recibir, adjudicar y reservar no son lo mismo.'},
    stock:{purpose:'Stock controla las existencias físicas, las reservas, las asignaciones y los materiales disponibles.',
      steps:['Identifica la empresa, el material y su tipo (por ejemplo, hierro negro o galvanizado).','Comprueba físico, reservado y libre antes de utilizarlo.','Para una salida, préstamo o adjudicación, identifica siempre la OT de destino.','Confirma después que el movimiento aparece correctamente reflejado.'],
      caution:'No confundas una recepción con una reserva ni sumes barras y milímetros como si fueran la misma unidad.'},
    fabricacion:{purpose:'Fabricación muestra los trabajos en curso, sus partidas y su avance hacia Pintura, Almacén o Entregas.',
      steps:['Localiza la OT y comprueba la empresa y sus partidas.','Revisa qué material está recibido y qué queda pendiente.','Consulta sus parciales y el estado del trabajo.','Cuando corresponda, sigue el circuito establecido hacia Cabina o Almacén.'],
      caution:'No des por terminada o entregada una OT solo porque una de sus partidas haya avanzado.'},
    agenda:{purpose:'Agenda diaria organiza las órdenes de trabajo, responsables, fechas y prioridades.',
      steps:['Busca la OT por referencia o descripción.','Comprueba fecha, responsable y estado.','Consulta los avisos de trabajos próximos o retrasados.','Antes de finalizar, revisa los materiales utilizados y el destino del trabajo.'],
      caution:'Cambiar una fecha o dar una OT por terminada afecta al seguimiento del taller.'},
    almacen:{purpose:'Almacén controla los trabajos listos para salida y el historial de entregas.',
      steps:['Busca la OT y verifica la empresa destinataria.','Comprueba qué unidades y partidas están preparadas.','Revisa si hay entregas parciales.','Registra la entrega únicamente cuando se haya realizado.'],
      caution:'Una OT puede tener entregas parciales; no confundas pendiente con entregado.'},
    herramientas:{purpose:'Gestión de Herramientas lleva las dotaciones, depósitos, préstamos, reparaciones y reposiciones.',
      steps:['Busca el departamento y el operario correspondiente.','Revisa la herramienta y su estado.','Distingue entre dotación, préstamo y envío a reparación.','Registra la devolución o reposición según el proceso que corresponda.'],
      caution:'No marques una herramienta como disponible si continúa prestada o en reparación.'},
    pintura:{purpose:'Cálculo de pintura ayuda a preparar materiales, superficies y colores para los trabajos de Cabina.',
      steps:['Identifica la OT y sus piezas.','Comprueba medidas, material y color RAL cuando corresponda.','Revisa la estimación y disponibilidad de pintura.','Confirma el circuito de envío a Cabina antes de darlo por terminado.'],
      caution:'Una estimación de pintura no sustituye al consumo real registrado.'},
    nesting_chapas:{purpose:'Nesting de Chapas prepara las piezas y estudia cómo distribuirlas sobre los formatos de chapa disponibles.',
      steps:['Define material, espesor y formatos disponibles.','Dibuja o introduce las piezas con sus medidas.','Revisa las alternativas y el número de chapas requerido.','Comprueba el plano antes de imprimirlo o enviarlo a cortar.'],
      caution:'Revisa las cotas y el método de corte; una distribución calculada necesita comprobación antes de fabricar.'}
  };
  function r50GuideAnswer(question){
    const q=norm(question);
    if(!/(?:explica|explicame|ensena|guiame|guia|ayuda|como hago|como se hace|como puedo|paso a paso|soy nuevo|no se utilizar|no conozco|para que sirve|como funciona)/.test(q))return null;
    const module=r48CatalogModule(q)||(
      /(?:este modulo|esta pantalla|aqui)/.test(q)?
      {moduleId:currentModule().id}:null);
    const key=module?.moduleId==='nesting'?'nesting_chapas':module?.moduleId;
    const guide=R50_GUIDES[key];
    if(!guide)return null;
    return guide.purpose+'\n\n**Para empezar:**\n'+guide.steps.map((x,i)=>(i+1)+'. '+x).join('\n')+
      '\n\n**Importante:** '+guide.caution+
      '\n\nPuedo acompañarte paso a paso. Dime qué quieres hacer exactamente y en qué parte te has quedado. No realizaré ningún cambio sin la operación y los permisos necesarios.';
  }
  window.LDH_AI_GUIA_R50=Object.freeze({version:'R50',readOnly:true,query:r50GuideAnswer});

  function r45Answer(question){
    const q=norm(question);
    const v=GLOBAL_VERSION.match(/R\d+/)?.[0]||'R50';
    if(/(?:que|cual|dime|indica|mostrar|consultar).{0,40}version.{0,60}(?:asistente|ia|ejecutando|actual)|version del asistente|que version/.test(q)){
      return '**Versión del Asistente IA: '+v+'**.\n\nMotor: '+mdSafe(GLOBAL_VERSION)+'. Catálogo de capacidades: '+mdSafe(aiR41State.version||'no cargado')+' ('+mdSafe(aiR41State.status)+'). El inventario de módulos R40 y el catálogo R43 son componentes distintos, no la versión del asistente.';
    }
    if(/(?:que|cuales|dime).{0,65}(?:desaparecid|retirad|eliminad|cambiad)|funciones? que (?:ya no|han dejado)|comparar? .{0,25}observaci/.test(q)||
       /(?:nuevas? funcion|funciones nuevas|botones nuevos|controles nuevos|detectar cambios|observador)/.test(q)){
      return r47ObserveAnswer();
    }
    if(/(?:que|cuales).{0,65}(?:puedes ejecutar|realmente|solo has detectado)|funciones (?:ejecutables|operativas)|detectad.{0,30}visualmente/.test(q)){
      const m=aiCapabilitySnapshot(),all=m.flatMap(x=>x.operations||[]);
      const declared=all.filter(x=>x.status==='declarada').length, pending=all.filter(x=>x.status==='pendiente').length;
      const visible=r45ControlSnapshot();
      return '**Capacidades reales · '+v+'**\n\n- **Ejecutable por esta IA:** navegación entre módulos permitidos y consultas locales específicamente conectadas y disponibles en la pestaña. No se certifica aquí ninguna escritura operativa.\n- **Detectado visualmente:** '+visible.controls.length+' etiquetas de controles en '+mdSafe(visible.mod.label)+'. Ver un botón no permite pulsarlo automáticamente.\n- **Catálogo declarativo:** '+declared+' operaciones declaradas y '+pending+' pendientes en el catálogo cargado; no se consideran verificadas ni ejecutables por estar listadas.\n- **Escritura:** sin permiso de la IA para recepciones, reservas, préstamos, movimientos o entregas.\n\nPara certificar cada operación hace falta conector real, permisos, prueba y registro verificable.';
    }
    if(/(?:puedes|es posible).{0,65}(?:detectar|descubrir).{0,45}(?:automatic|sin que)|(?:detectar|descubrir).{0,60}funciones de un modulo/.test(q)){
      return '**Detección automática · '+v+'**\n\n**Parcialmente.** Puedo observar las etiquetas de controles visibles del módulo abierto y compararlas con una observación anterior guardada en este navegador. No inspecciono automáticamente todo el código, pantallas cerradas ni funciones internas, y no incorporo esos controles al catálogo ejecutable. Para integrarlos hay que revisar su contrato de datos, permisos y pruebas.';
    }
    if(/(?:botones|funciones).{0,55}preparacion.{0,55}(?:integrad|pendient)|preparacion.{0,60}(?:botones|funciones).{0,30}(?:no tienes|sin integrar)/.test(q)){
      const entries=aiCapabilitySnapshot().find(x=>x.moduleId==='preparacion');
      const ops=(entries?.operations||[]).map(o=>'- '+mdSafe(o.label)+': **'+mdSafe(o.status)+'**, '+(o.mode==='escritura'?'sin permiso de escritura':'consulta declarada (no verificada)')).join('\n');
      const current=currentModule();
      return '**Preparación · integración pendiente**\n\n'+(ops||'No hay catálogo de Preparación cargado.')+
        '\n\n'+(current.id==='preparacion'?'La observación visual puede hacerse aquí, pero una etiqueta no demuestra integración.':'Abre Preparación de pedidos y pregunta «¿Qué controles nuevos detectas en este módulo?» para inspeccionar sus botones visibles.')+
        '\n\nLa lista anterior procede del catálogo; no equivale a una auditoría del código ni determina por sí sola qué botón falta por integrar.';
    }
    if(/(?:que informacion necesitas|como (?:incorporar|registrar|integrar)|que hace falta).{0,90}(?:funcion|catalogo)|(?:incorporar|registrar).{0,40}funcion nueva/.test(q)){
      return '**Integración segura de una función nueva · '+v+'**\n\nSe necesita: nombre y módulo; comportamiento de lectura o escritura; datos y origen autoritativo; identificador de operación; condiciones y estados; permisos de usuario; errores y confirmaciones; historial o trazabilidad; prueba controlada y regresión de funciones existentes.\n\n**Procedimiento:** observar → documentar → revisar implementación real → añadir al catálogo como «declarada» → probar en aislamiento → marcar «verificada» solo con evidencia. Una operación de escritura permanece bloqueada hasta autorización e integración explícitas. No se modificará Stock, reservas, préstamos ni datos reales para catalogarla.';
    }
    return null;
  }
  window.LDH_AI_R45=Object.freeze({version:'R45',readOnly:true,answer:r45Answer,observe:r45Observe});

  function tryLocalDeterministicAnswer(userText){
    if(!LOCAL_FACTS_FIRST)return null;
    const mod=window.__LDH_AI_GLOBAL_MODULE__?.()||{id:'desconocido'};
    const extra=window.__LDH_AI_GLOBAL_CONTEXT__?.(userText)||null;

    // R18: la conversación básica del módulo se resuelve SIEMPRE en local antes
    // de decidir si la frase contiene "explica", "paso a paso", etc. Así los
    // botones Explicar / Guíame / Revisar / Módulos disponibles siguen funcionando
    // aunque Groq esté sin cuota o desconectado.
    const r43=r43SourceDiagnostic(userText)||r43OtAnswer(userText)||r43CurrentModuleAnswer(userText)||r43UiObserver(userText);
    if(r43)return r43;
    const prepR42=preparationReadOnlyR42(userText);
    if(prepR42)return prepR42;
    const exactOt=exactOtReadOnlyAnswer(userText);
    if(exactOt)return exactOt;
    const moduleBasic=localModuleBasicAnswer(userText,mod,extra);
    if(moduleBasic)return moduleBasic;

    // Datos exactos de Herramientas, Stock, Ferretería y resúmenes de cualquier
    // módulo también se intentan localmente antes de consumir una llamada de chat.
    const toolExact=herramientasExactAnswer(userText,mod,extra);
    if(toolExact)return toolExact;
    const stockExact=stockExactAnswer(userText,mod,extra);
    if(stockExact)return stockExact;
    const ferExact=ferreteriaExactAnswer(userText,mod,extra);
    if(ferExact)return ferExact;
    const summaryExact=localSummaryExactAnswer(userText,mod,extra);
    if(summaryExact)return summaryExact;

    if(needsCentralReasoning(userText))return null;
    return flowExactAnswer(userText)||null;
  }
  function localQuickSummaryAnswer(){
    const mod=window.__LDH_AI_GLOBAL_MODULE__?.()||{id:'desconocido',label:'Gestión Taller'};
    const extra=window.__LDH_AI_GLOBAL_CONTEXT__?.('resumen local')||null;
    if(mod.id==='preparacion'){
      const prep=localPreparationScreenReview();
      if(prep)return prep;
    }
    const entries=localSummaryEntries(extra).slice(0,12);
    if(entries.length){
      const body=entries.map(e=>'| '+mdSafe(e.label)+' | **'+mdSafe(typeof e.value==='number'?fmtLocal(e.value):e.value)+'** |').join('\n');
      return {handled:true,text:'**Resumen local · '+mdSafe(extra?.modulo||mod.label)+'**\n\n| Dato | Valor |\n|---|---:|\n'+body};
    }
    const actions=localModuleActions(extra);
    if(actions.length){
      return {handled:true,text:'**Resumen local · '+mdSafe(extra?.modulo||mod.label)+'**\n\nNo hay un resumen numérico específico cargado en este módulo. Sí puedo consultar sus controles y navegación sin Groq.\n\n'+localActionsMarkdown(mod,actions)};
    }
    return {handled:true,text:'**'+mdSafe(extra?.modulo||mod.label)+'** está disponible, pero todavía no tiene un resumen local específico programado.'};
  }
  function localHelpPrompt(action){
    return ({
      explain:'Explícame qué puedo hacer en este módulo y cuáles son sus acciones principales',
      guide:'Guíame paso a paso usando los controles visibles de este módulo',
      review:'Revisa lo que hay visible en este módulo y dime qué requiere atención',
      where:'¿Qué módulo estoy viendo?',
      actions:'¿Qué acciones principales y controles tengo en este módulo?',
      modules:'Explícame los módulos de Gestión Taller a los que puedes llevarme'
    })[action]||'';
  }
  function rememberLocalExchange(userLabel,reply){
    state.history.push({role:'user',content:userLabel},{role:'assistant',content:reply});
    if(state.history.length>16)state.history=state.history.slice(-16);
    window.__LDH_AI_GLOBAL_SAVE_HISTORY__?.(state.history);
  }

  function sendLocalHelp(action,userLabel){
    if(state.busy)return;
    const prompt=action==='summary'?'Ayúdame a entender este módulo y qué datos puedo consultar.':
      localHelpPrompt(action)||String(userLabel||'Necesito ayuda con este módulo');
    send(prompt);
  }

  function openModuleLocal(id,userLabel){
    if(state.busy)return;
    const target=MODULES.find(m=>m.id===id);
    if(!target)return;
    const shown=text(userLabel||('Abrir '+target.label));
    addMessage('user',shown);
    const current=window.__LDH_AI_GLOBAL_MODULE__?.()||currentModule();
    if(current?.id===target.id){
      const reply='Ya estás en **'+mdSafe(target.label)+'**.';
      addMessage('assistant',reply);
      setStatus('Asistente local · sin Groq · '+target.label,'ok');
      return;
    }
    const reply='Abriendo **'+mdSafe(target.label)+'**…';
    addMessage('assistant',reply);
    setStatus('Asistente local · navegación directa · sin Groq','ok');
    setTimeout(()=>window.__LDH_AI_GLOBAL_NAVIGATE__?.(target.id),220);
  }


  // R51: interpretacion libre por IA; herramientas de servidor de solo lectura.

  // R55: peticiones compactas para Gemma/Workers AI. Nunca se inventan respuestas.
  async function r51Model(messages,maxTokens){
    const mode=providerSelect?.value||storedProvider();
    const system=messages.find(m=>m?.role==='system');
    const dialog=messages.filter(m=>m&&['user','assistant'].includes(m.role));
    const recent=dialog.slice(-5).map(m=>({role:m.role,content:text(m.content).slice(0,650)}));
    const older=dialog.slice(0,Math.max(0,dialog.length-5));
    const summary=older.slice(-6).map(m=>(m.role==='user'?'Usuario: ':'Asistente: ')+
      text(m.content).slice(0,160)).join('\n');
    const prompt=text(system?.content||'').slice(0,6900)+
      (summary?'\nConversación previa resumida (solo contexto):\n'+summary.slice(0,1000):'');
    const safeMessages=[{role:'system',content:prompt},...recent];
    const request={scope:'gestion',messages:safeMessages,temperature:0.15,
      max_completion_tokens:Math.min(1150,Math.max(350,Number(maxTokens)||850))};
    function extract(response){
      const content=response?.choices?.[0]?.message?.content;
      if(typeof content==='string')return content.trim();
      if(Array.isArray(content))return content.map(x=>typeof x==='string'?x:(x?.text||'')).join('').trim();
      if(typeof response?.response==='string')return response.response.trim();
      if(typeof response?.result?.response==='string')return response.result.response.trim();
      return '';
    }
    async function groq(){
      state.groqCalls++;
      const res=await bridge('/chat',{...request,reasoning_effort:'medium'});
      return extract(res);
    }
    if(mode==='groq'){
      const result=await groq();
      if(!result)throw Error('Groq no devolvió una respuesta utilizable.');
      return result;
    }
    try{
      const response=await bridge('/chat-workers-ai',request);
      const result=extract(response);
      if(result)return result;
      throw new Error('Workers AI no devolvió texto utilizable');
    }catch(error){
      const message=String(error?.message||error);
      const canRetry=/no devolvi[oó] texto|respuesta vac[ií]a|no ha devuelto una respuesta|empty response/i.test(message);
      if(canRetry){
        // Un único reintento compacto sin alargar la conversación ni superar el límite del Worker.
        const last=recent[recent.length-1]||{role:'user',content:'Continúa la consulta'};
        const compactRequest={...request,messages:[
          {role:'system',content:prompt.slice(0,3000)+'\nResponde a la última pregunta con texto sencillo. Si faltan datos verificados, dilo. Si se pide JSON, devuelve JSON válido.'},
          ...recent.slice(-3,last.role==='user'?-1:undefined),last
        ],max_completion_tokens:Math.max(600,request.max_completion_tokens)};
        try{
          const retry=extract(await bridge('/chat-workers-ai',compactRequest));
          if(retry)return retry;
        }catch(e){
          if(mode!=='auto')throw e;
        }
      }
      if(mode==='auto'&&![400,401,403,413,422].includes(Number(error?.status))){
        const fallback=await groq();
        if(fallback)return fallback;
      }
      throw error;
    }
  }
  function r51Parse(raw){
    const t=String(raw||'').replace(/^\s*```(?:json)?/i,'').replace(/```\s*$/,'').trim();
    try{return JSON.parse(t);}catch(_){}
    const a=t.indexOf('{'),b=t.lastIndexOf('}');
    if(a>=0&&b>a){try{return JSON.parse(t.slice(a,b+1));}catch(_){}}
    return null;
  }
  function r51History(){
    return state.history.slice(-12).filter(x=>x&&['user','assistant'].includes(x.role))
      .map(x=>({role:x.role,content:text(x.content).slice(0,950)}));
  }
  function r51Knowledge(){
    return JSON.stringify(aiCapabilitySnapshot().map(m=>({
      modulo:MODULES.find(x=>x.id===m.moduleId)?.label||m.moduleId,
      operaciones:m.operations.map(o=>({funcion:o.label,tipo:o.mode,estado:o.status}))
    }))).slice(0,11000);
  }



  // R57: conocimiento documentado consultable por el modelo, no respuestas programadas.
  function r57KnowledgeEvidence(query){
    const q=norm(query),catalogue=aiCapabilitySnapshot();
    const candidates=catalogue.map(m=>({
      m,label:MODULES.find(x=>x.id===m.moduleId)?.label||m.moduleId,
      score:(q.includes(norm(m.moduleId.replace(/_/g,' ')))?3:0)+
        (q.includes(norm(MODULES.find(x=>x.id===m.moduleId)?.label||m.moduleId))?5:0)
    })).sort((a,b)=>b.score-a.score);
    const selected=candidates.filter(x=>x.score>0).slice(0,4);
    const records=(selected.length?selected:candidates).slice(0,selected.length?4:16)
      .map(({m,label})=>({modulo:label,versionDeclarada:m.version,
        capacidades:m.operations.slice(0,35).map(o=>({nombre:o.label,detalle:o.detail||'',tipo:o.mode,estado:o.status}))}));
    return {verificado:true,fuente:'Catálogo interno documentado (no lectura operativa)',
      modulosDisponibles:MODULES.map(m=>m.label),catalogo:records,
      reglasDeProcedimiento:operationCatalogForQuery(query).slice(0,2500),
      limites:'Un catálogo no prueba que todas sus operaciones estén integradas. Las consultas de datos actuales exigen lector de servidor y permisos; no inventar pasos que no estén documentados.'};
  }

  // R56: fuentes de lectura con control de alcance. Nunca pasar copias completas al modelo.
  async function r56LiveBackup(){
    // El respaldo compartido está en backups/backup_main, no en taller_data.
    const {fs,db}=await r49Db('flujo');
    const snap=await r49Deadline(fs.getDocFromServer(fs.doc(db,'backups','backup_main')));
    if(!snap.exists())throw Error('No hay respaldo global publicado.');
    const head=snap.data()||{},n=Number(head.totalChunks);
    if(!Number.isSafeInteger(n)||n<1||n>35)throw Error('Respaldo sin índice de fragmentos válido.');
    // Un respaldo no es un estado transaccional. Solo se utiliza para
    // configuración y documentación, nunca para cantidades operativas.
    const chunks=await r49Deadline(Promise.all(Array.from({length:n},(_,i)=>
      fs.getDocFromServer(fs.doc(db,'backups','backup_main','chunks',String(i))))),22000);
    if(chunks.some(x=>!x.exists()||typeof x.data()?.part!=='string'))
      throw Error('El respaldo compartido tiene partes ausentes.');
    const raw=chunks.map(x=>x.data().part).join('');
    if(head.totalBytes&&Number(head.totalBytes)!==raw.length)throw Error('Longitud del respaldo inconsistente.');
    const keys=JSON.parse(raw);
    if(!keys||typeof keys!=='object'||Array.isArray(keys))throw Error('Formato de respaldo no válido.');
    return {keys,meta:head,readAt:new Date().toISOString(),source:'Firestore gestion-taller-v2/backups/backup_main'};
  }
  function r56SafeOverview(value){
    if(!value||typeof value!=='object')return {estado:'sin registro estructurado'};
    const names=['concepts','variableConceptsV1','deliveryCompanies','companies','departments','miniAgenda','colors','colores','ralColors','pinturas','trabajos','deliveries','materials','tasks'];
    const counts={};
    for(const k of names){const v=value[k];if(Array.isArray(v))counts[k]=v.length;else if(v&&typeof v==='object')counts[k]=Object.keys(v).length;}
    return counts;
  }
  async function r56BackupEvidence(domain){
    const x=await r56LiveBackup(),all=x.keys;
    const parseKey=k=>parseJson(all[k],null);
    const flow=parseKey('TallerFlowDB')||parseKey('ldh_db')||{};
    const data={
      calculo:()=>({conteos:r56SafeOverview(flow),planos:'Fuente específica concept_planos disponible para consulta'}),
      configuracion:()=>({conteos:r56SafeOverview(flow),clavesDeConfiguracion:Object.keys(all).filter(k=>/^(calc_|pintura_|ldh_paint_|ldh_logo)/.test(k)).slice(0,30)}),
      ubicaciones:()=>({empresas:Array.isArray(flow.deliveryCompanies)?flow.deliveryCompanies.slice(0,24).map(c=>({nombre:String(c?.name||c?.nombre||'').slice(0,70)})):[],
        conteos:r56SafeOverview(flow)}),
      pintura:()=>({coloresGuardados:Object.keys(all).filter(k=>/^pintura_(db_colores|calibraciones|lista|manos)/.test(k)),
        advertencia:'Estos ajustes proceden del respaldo global; el cálculo/consumo de pintura actual puede depender de otros datos.'})
    };
    const fn=data[domain];
    return {verificado:false,fuente:x.source,fecha:x.readAt,
      estado:'copia de respaldo no autoritativa para el estado operativo actual',
      datos:fn?fn():{conteos:r56SafeOverview(flow)},
      nota:'Lectura correcta de respaldo, pero NO asegura sincronización del módulo ni permite afirmar cantidades o movimientos actuales.'};
  }
  async function r56FerreteriaEvidence(query){
    const {fs,db}=await r49Db('ordenes');
    const snap=await r49Deadline(fs.getDocFromServer(fs.doc(db,'taller_ferreteria_v2','main')));
    if(!snap.exists())return {verificado:false,fuente:'Ferretería',nota:'No se ha publicado el documento de Ferretería.'};
    const all=snap.data()||{};
    const data=all.payload&&typeof all.payload==='object'?all.payload:all;
    if(!Array.isArray(data.materials)||!Array.isArray(data.stock))return {verificado:false,fuente:'Ferretería',nota:'El documento publicado no tiene estructura de stock reconocida.'};
    const words=norm(query).split(/\s+/).filter(w=>w.length>2&&!['ferreteria','stock','cuanto','cuantos','cuantas','tenemos','hay','disponibles','material','actuales'].includes(w));
    const map=new Map(data.materials.map(m=>[String(m.id),m]));
    const matches=data.stock.map(r=>({material:String(map.get(String(r.materialId))?.name||r.name||''),
      empresa:String(r.companyId||''),
      fisico:r43SafeQuantity(r,['physical','qty','cantidad','actual']),reservado:r43SafeQuantity(r,['reserved']),
      libre:r43SafeQuantity(r,['free'])})).filter(r=>words.length&&words.some(w=>norm(r.material).includes(w))).slice(0,25);
    return {verificado:true,fuente:'Firestore gestion-taller-2a439/taller_ferreteria_v2/main',
      fecha:new Date().toISOString(),materiales:data.materials.length,filas:data.stock.length,
      coincidencias:matches,coincidenciasLimitadas:matches.length===25,
      nota:'Lectura de servidor de Ferretería. No se suman filas de empresas diferentes y puede haber movimientos sin publicar.'};
  }
  async function r56PlansEvidence(query){
    const x=await r53Collection('flujo',['concept_planos'],180);
    const words=norm(query).split(/\s+/).filter(w=>w.length>3&&!['planos','plano','concepto','conceptos','calculo','calcular'].includes(w));
    const rows=x.rows.filter(o=>o.active!==false).map(o=>({
      concepto:String(o.conceptName||o.conceptNameKey||'').slice(0,70),
      titulo:String(o.name||o.title||o.label||'').slice(0,70),
      tipo:String(o.type||o.provider||'').slice(0,30),
      descripcion:String(o.description||'').slice(0,120)
    })).filter(o=>!words.length||words.some(w=>norm(Object.values(o).join(' ')).includes(w))).slice(0,40);
    return {verificado:!x.limited,fuente:'Firestore gestion-taller-v2/concept_planos',fecha:x.readAt,
      planos:rows,limite:x.limited,nota:'Enlaces y metadatos de planos, no cálculo actualizado de materiales de una OT.'};
  }

  // Flujo V19: lectura de fases por referencia, sin deducir estados a partir de etiquetas legacy.
  async function r56PhaseEvidence(query,area='fabricacion'){
    const d=await r49ServerDoc('flujo','fabricacion');
    const map=d.data?.phaseFlowV19;
    if(!map||typeof map!=='object')return {verificado:false,fuente:d.source,fecha:d.readAt,
      nota:'El servidor no contiene un mapa de fases V19 interpretable; no atribuir fases.'};
    const ref=otRefFromText(query),all=Object.values(map).filter(x=>x&&typeof x==='object'&&x.flow);
    const rows=all.map(e=>({
      referencia:String(e.workRef||e.displayRef||''),
      empresa:String(e.company||'').slice(0,70),
      concepto:String(e.concept||'').slice(0,100),
      fabricacion:r43SafeQuantity(e.flow,['fab','fabricacion']),
      pintura:r43SafeQuantity(e.flow,['pintura']),
      almacen:r43SafeQuantity(e.flow,['almacen']),
      entregado:r43SafeQuantity(e.flow,['entregado']),
      actualizacion:e.updatedAtISO||null,
      origen:e.source||null
    })).filter(x=>!ref||otRefFromText(x.referencia)===ref);
    const target=area==='almacen'?'almacen':null;
    const selected=target&&!ref?rows.filter(x=>(x.almacen||0)>0):rows;
    return {verificado:true,fuente:'Firestore gestion-taller-v2/taller_data/fabricacion/phaseFlowV19',
      fecha:d.readAt,consultada:ref||null,totalFilas:rows.length,
      fases:selected.slice(0,40),limitado:selected.length>40,
      nota:'Unidades por fase según mapa autoritativo V19 publicado. Una OT puede tener unidades en varias fases. Un mapa no acredita la conciliación con todas las reservas, consumos o entregas externas; podrían existir cambios todavía no sincronizados.'};
  }
  async function r56AlmacenEvidence(query){
    return r56PhaseEvidence(query,'almacen');
  }
  async function r56SharedStockEvidence(domain,query){
    const p=await r49StockPublished(),db=p.data;
    const keywords=norm(query).split(/\s+/).filter(w=>w.length>3&&!['tableros','tablero','stock','cuanto','cuantos','cuantas','tenemos','materiales','existencias'].includes(w));
    const mats=new Map(db.materials.map(m=>[String(m.id),m]));
    const rows=db.stock.map(r=>({material:String(mats.get(String(r.materialId))?.name||r.name||''),
      empresa:String(r.companyId||''),categoria:String(mats.get(String(r.materialId))?.cat||mats.get(String(r.materialId))?.category||''),
      fisico:r43SafeQuantity(r,['physical','qty','cantidad','stock','actual']),
      reservado:r43SafeQuantity(r,['reserved']),libre:r43SafeQuantity(r,['free'])}))
      .filter(x=>keywords.length&&keywords.some(w=>norm(x.material+' '+x.categoria).includes(w))).slice(0,25);
    return {verificado:true,fuente:'Stock común publicado en Firestore',dominio:domain,fecha:p.meta.readAt,
      filas:rows,coincidenciasLimitadas:rows.length===25,
      nota:'Fuente de existencias de Stock. No equivale a la pantalla específica de recepción o los históricos locales del terminal.'};
  }

  // R53: conectores globales de solo lectura, nunca se usan instantaneas locales.
  const R53_COVERAGE={
    agenda:'ordenes/taller_data/work_orders/orders',preparacion:'flujo/taller_data/preparacion',
    fabricacion:'flujo/taller_data/fabricacion',stock:'stock/taller_data/stock',
    herramientas:'flujo/backups/gestion_herramientas_v6',nesting:'flujo/chapas_trabajos',
    calculo:'flujo/concept_planos + respaldo compartido (solo diseño)',configuracion:'flujo/backups/backup_main (no autoritativo)',almacen:'flujo/taller_data/fabricacion/phaseFlowV19 (por unidades)',pintura:'flujo/backups/backup_main (ajustes, no consumo)',ferreteria:'ordenes/taller_ferreteria_v2/main',tableros:'stock/taller_data/stock (existencias compartidas)',ubicaciones:'flujo/backups/backup_main (copia no autoritativa)',compras:null
  };
  async function r53Collection(project,path,limit=500){
    const {fs,db}=await r49Db(project);
    const snap=await r49Deadline(fs.getDocsFromServer(fs.query(fs.collection(db,...path),fs.limit(limit))),18000);
    return {rows:snap.docs.map(x=>({id:x.id,...x.data()})),fromServer:true,limited:snap.size>=limit,
      readAt:new Date().toISOString()};
  }
  function r53Due(value){
    const x=String(value||'').trim();
    if(/^\d{4}-\d{2}-\d{2}/.test(x))return x.slice(0,10);
    const m=x.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    return m?m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):null;
  }
  async function r53AgendaEvidence(query){
    const data=await r53Collection('ordenes',['taller_data','work_orders','orders']);
    const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'});
    const ref=otRefFromText(query);
    const q=norm(query);
    let orders=data.rows.filter(o=>o&&!o.archivedV2&&String(o.status||'pending')==='pending')
      .map(o=>({reference:String(o.reference||o.ref||''),company:String(o.companyName||o.company||''),
        description:String(o.description||o.concept||o.concepto||'').slice(0,110),
        due:r53Due(o.deliveryDate||o.execDate||o.fechaEjecucion||o.datePrev),
        state:String(o.status||'')}));
    if(ref)orders=orders.filter(o=>otRefFromText(o.reference)===ref);
    else if(/retras|vencid|caduc/.test(q))orders=orders.filter(o=>o.due&&o.due<today);
    return {verificado:!data.limited,fuente:'Firestore gestion-taller-2a439 / taller_data/work_orders/orders',
      fecha:data.readAt,fechaLocal:today,ordenes:orders.slice(0,45),totalCoincidencias:orders.length,
      truncado:data.limited||orders.length>45,nota:'Órdenes pendientes según fecha de entrega y estado publicado. Si hay más de 500 registros o cambios locales pendientes, el conjunto puede ser incompleto.'};
  }

  async function r53ToolsEvidence(){
    const {fs,db}=await r49Db('flujo');
    const metaSnap=await r49Deadline(fs.getDocFromServer(fs.doc(db,'backups','gestion_herramientas_v6')));
    if(!metaSnap.exists())return {verificado:false,fuente:'Herramientas',nota:'No existe publicación de Herramientas.'};
    const meta=metaSnap.data()||{},n=Number(meta.totalChunks);
    if(!meta.revision||!Number.isSafeInteger(n)||n<1||n>120)
      return {verificado:false,fuente:'Herramientas',nota:'La publicación no tiene un índice de fragmentos válido.'};
    const docs=await r49Deadline(Promise.all(Array.from({length:n},(_,i)=>
      fs.getDocFromServer(fs.doc(db,'backups','gestion_herramientas_v6','chunks',meta.revision+'_'+i)))),24000);
    if(docs.some(x=>!x.exists()||x.data()?.revision!==meta.revision||typeof x.data()?.part!=='string'))
      return {verificado:false,fuente:'Herramientas',nota:'Faltan fragmentos o no coinciden con la revisión publicada.'};
    const raw=docs.map(x=>x.data().part).join('');
    if(Number(meta.totalChars)!==raw.length)
      return {verificado:false,fuente:'Herramientas',nota:'Error de longitud de la copia publicada.'};
    if(meta.digest&&String(meta.digest).startsWith('sha256:')){
      const bytes=new TextEncoder().encode(raw);
      const hash=await crypto.subtle.digest('SHA-256',bytes);
      const digest='sha256:'+Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
      if(digest!==meta.digest)return {verificado:false,fuente:'Herramientas',nota:'La firma de integridad no coincide.'};
    }else return {verificado:false,fuente:'Herramientas',nota:'No se puede confirmar la integridad de la copia remota.'};
    const data=JSON.parse(raw);
    if(!Array.isArray(data.tools)||!Array.isArray(data.operators)||!Array.isArray(data.personalAssignments))
      return {verificado:false,fuente:'Herramientas',nota:'Estructura del documento incompatible.'};
    return {verificado:true,fuente:'Firestore Herramientas revisión '+String(meta.revision).slice(0,45),
      fecha:new Date().toISOString(),herramientas:data.tools.length,operarios:data.operators.length,
      dotaciones:data.personalAssignments.length,departamentos:Array.isArray(data.departments)?data.departments.length:null,
      prestamos:Array.isArray(data.loans)?data.loans.length:null,
      nota:'Revisión y firma SHA-256 comprobadas. Los recuentos reflejan el JSON publicado; las situaciones individuales deben cruzarse con sus estados antes de afirmarlas.'};
  }
  async function r53NestingEvidence(){
    const result=await r53Collection('flujo',['chapas_trabajos'],120);
    return {verificado:!result.limited,fuente:'Firestore gestion-taller-v2/chapas_trabajos',
      fecha:result.readAt,trabajos:result.rows.map(x=>({ref:x.ref||'',nombre:x.name||'',empresa:x.company||'',modificado:x.updatedAt||'',archivado:!!x.archived})).slice(0,40),
      total:result.rows.length,truncado:result.limited,nota:'Inventario de trabajos Nesting; no afirma cálculos de cortes sin leer y validar el payload de cada estudio.'};
  }

  async function r53VerifyConnections(){
    const tests=[
      ['Agenda y órdenes',()=>r53Collection('ordenes',['taller_data','work_orders','orders'],1)],
      ['Preparación',()=>r49ServerDoc('flujo','preparacion')],
      ['Fabricación',()=>r49ServerDoc('flujo','fabricacion')],
      ['Stock',()=>r49StockPublished()],
      ['Herramientas',()=>r53ToolsEvidence()],
      ['Nesting de Chapas',()=>r53NestingEvidence()],
      ['Ferretería',()=>r56FerreteriaEvidence('')],
      ['Tableros',()=>r56SharedStockEvidence('tableros','')],
      ['Cálculo de planos',()=>r56PlansEvidence('')],
      ['Configuración (respaldo)',()=>r56BackupEvidence('configuracion')],
      ['Almacén (fases)',()=>r56AlmacenEvidence('')]
    ];
    const results=await Promise.all(tests.map(async ([module,read])=>{
      try{const d=await read();return {modulo:module,verificado:d.verificado!==false,
        alcance:module==='Herramientas'?'Copia íntegra y firma comprobadas':module==='Stock'?'Publicación fragmentada completa':'Lectura de servidor',
        observacion:d.verificado===false?d.nota||'sin validar':undefined};}
      catch(e){return {modulo:module,verificado:false,observacion:String(e?.code||e?.message||e).slice(0,130)};}
    }));
    return {verificado:results.every(x=>x.verificado),fuente:'Verificación independiente de Firestore',
      resultados:results,pendientes:r53CoverageSummary().filter(x=>x.estado!=='conector de servidor: requiere prueba de lectura').map(x=>({modulo:x.modulo,estado:x.estado})),
      nota:'Lectura de servidor no certifica sincronización entre módulos ni datos locales aún sin publicar.'};
  }

  function r53CoverageSummary(){
    return Object.entries(R53_COVERAGE).map(([id,path])=>({modulo:id,origen:path||null,
      estado:!path?'pendiente de adaptador autoritativo':/respaldo|sin conciliar|no autoritativo/.test(path)?'acceso parcial: no certifica estado actual':'conector de servidor: requiere prueba de lectura'}));
  }
  window.LDH_AI_R53_COVERAGE=Object.freeze({readOnly:true,list:r53CoverageSummary,verify:r53VerifyConnections});

  async function r51Lookup(call){
    const source=String(call?.source||'none');
    const query=String(call?.query||'').slice(0,400);
    if(source==='agenda')return await r53AgendaEvidence(query);
    if(source==='herramientas')return await r53ToolsEvidence();
    if(source==='nesting')return await r53NestingEvidence();
    if(source==='cobertura')return await r53VerifyConnections();
    if(source==='conocimiento')return r57KnowledgeEvidence(query);
    if(source==='ferreteria')return await r56FerreteriaEvidence(query);
    if(source==='tableros')return await r56SharedStockEvidence('tableros',query);
    if(source==='calculo')return await r56PlansEvidence(query);
    if(source==='configuracion'||source==='ubicaciones'||source==='pintura')return await r56BackupEvidence(source);
    if(source==='almacen')return await r56AlmacenEvidence(query);
    if(source==='stock'){
      const p=await r49StockPublished(),db=p.data;
      const rows=r50MaterialCandidates(query,db).slice(0,18).map(c=>({
        material:c.name,empresa:c.company,
        tipo:c.mat.tipo||c.mat.type||c.mat.ironType||c.mat.acabado||c.mat.finish||c.row.tipo||c.row.type||null,
        unidad:c.mat.unit||c.mat.unidad||c.row.unit||null,
        fisico:r43SafeQuantity(c.row,['physical','qty','cantidad','stock','actual']),
        reservado:r43SafeQuantity(c.row,['reserved']),
        asignado:r43SafeQuantity(c.row,['assigned']),
        libre:r43SafeQuantity(c.row,['free'])
      }));
      return {verificado:true,fuente:'Firestore Stock, documento publicado completo',consulta:query,
        fecha:p.meta.readAt,publicado:p.meta.data?.updatedAtISO||null,
        coincidencias:rows,nota:'Puede haber cambios locales aún sin publicar. No sumar tipos ni empresas diferentes; no deducir cantidades ausentes.'};
    }
    if(source==='preparacion'){
      const d=await r49ServerDoc('flujo','preparacion'),reference=otRefFromText(query);
      const data=d.data?.data&&typeof d.data.data==='object'?d.data.data:{};
      if(!reference)return {verificado:true,fuente:d.source,fecha:d.readAt,nota:'Para consultar material de una OT es necesaria su referencia.'};
      const entry=Object.entries(data).find(([k])=>k.startsWith('prep_recepcion_')&&r43RefMatches(k.slice(15),reference));
      const arr=entry?parseJson(entry[1],null):null;
      if(!Array.isArray(arr))return {verificado:true,fuente:d.source,fecha:d.readAt,referencia:reference,nota:'No aparece ficha de recepción interpretable; no implica que la OT no exista.'};
      return {verificado:true,fuente:d.source,fecha:d.readAt,referencia:reference,partidas:arr.slice(0,35).map((x,i)=>({
        material:String(firstValue(x,['mat','material','name','nombre','materialName'],'Partida '+(i+1))).slice(0,100),
        pedido:r43SafeQuantity(x,['qty_pedida','pedida','requested','qty','cantidad']),
        recibido:r43SafeQuantity(x,['qty_recibida','recibida','received']),
        unidad:String(firstValue(x,['unit','unidad','unitBasis'],'')).slice(0,25)
      })),nota:'Recepción no implica reserva, consumo ni deuda. Puede haber cambios locales sin publicar.'};
    }
    if(source==='fabricacion')return await r56PhaseEvidence(query,'fabricacion');
    return {verificado:false,nota:'No existe lector de servidor verificado para esta consulta.'};
  }

  // R52: selección de fuente y redacción son dos fases separadas.
  // Ninguna pregunta debe fallar solo porque el planificador no redacte answer.
  async function r51Reason(question){
    if(aiR41State.status!=='cargado')await refreshAiCapabilitiesR41();
    const history=r51History(),current=currentModule();
    const planMessages=[
      {role:'system',content:
        'Eres un selector de fuentes de datos para Gestión Taller. Analiza la última pregunta junto al historial. '+
        'Devuelve SOLO JSON con {"source":"none|conocimiento|stock|preparacion|fabricacion|agenda|herramientas|nesting|calculo|configuracion|ubicaciones|pintura|almacen|ferreteria|tableros|cobertura","query":"consulta completa"}; '+
        'sin respuesta redactada. Para explicaciones de funciones y procedimientos de cualquier módulo elige conocimiento; para conversación libre elige none. '+
        'Para datos ACTUALES de existencias usa stock; recepción por OT preparacion; fases fabricacion; '+
        'trabajos retrasados, avisos y fechas agenda; herramientas prestadas herramientas; trabajos de chapas nesting; planos de calculo calculo; opciones de configuracion configuracion; empresas y ubicaciones ubicaciones; colores y ajustes de pintura pintura; trabajos en almacen almacen; tornillos y ferreteria ferreteria; tableros tableros; cobertura de fuentes cobertura. '+
        'Conserva del historial las medidas, empresa, acabado y referencia de OT cuando el usuario responda solo un detalle. '+
        'No presupongas que una fuente tiene lector verificado.'},
      ...history,{role:'user',content:question.slice(0,1400)}
    ];
    let selection=null;
    try{
      const proposed=await r51Model(planMessages,330);
      selection=r51Parse(proposed);
    }catch(e){
      // La respuesta al usuario debe seguir siendo posible sin datos operativos.
      console.warn('[IA R52] Selector no disponible',String(e?.message||e).slice(0,120));
    }
    const choices=new Set(['none','conocimiento','stock','preparacion','fabricacion','agenda','herramientas','nesting','calculo','configuracion','ubicaciones','pintura','almacen','ferreteria','tableros','cobertura']);
    const rawSource=String(selection?.source||selection?.tool?.source||'none').toLowerCase();
    const source=choices.has(rawSource)?rawSource:'none';
    const fullQuery=String(selection?.query||selection?.tool?.query||question).slice(0,400);
    let evidence={verificado:false,fuente:'sin lectura solicitada',nota:'No se ha consultado ningún dato actual.'};
    if(source!=='none'){
      try{evidence=await r51Lookup({source,query:fullQuery});}
      catch(e){evidence={verificado:false,fuente:source,nota:'No fue posible consultar el servidor.',error:String(e?.code||e?.message||e).slice(0,150)};}
    }
    // Si el planificador no entrega JSON, la IA puede responder a una consulta
    // no factual, pero jamás afirmar valores actuales sin EVIDENCIA verificada.
    const base=[
      'Eres el asistente global de Gestión Taller y formador de operarios. Habla español natural, sencillo y profesional.',
      'Comprende la pregunta libre usando el historial, incluidas respuestas cortas como "negro de SKLUM".',
      'Da explicaciones prácticas, adaptadas a la experiencia del usuario; no repitas plantillas genéricas.',
      'Solo lectura: no ejecutes cambios ni inventes botones, procedimientos, cifras o estados.',
      'Las funciones del catálogo son declarativas, no todas están integradas.',
      'Para cifras, retrasos o estados actuales utiliza EXCLUSIVAMENTE EVIDENCIA verificada. Si no existe, dilo claramente y explica qué falta; nunca recurras a cachés.',
      'Un documento leído del servidor puede no contener movimientos locales no sincronizados.',
      'La pregunta puede referirse a cualquier módulo aunque el usuario esté en '+current.label+'.',
      'FUENTE_SELECCIONADA='+source,
      'CONSULTA_CONTEXTUAL='+fullQuery,
      'EVIDENCIA='+JSON.stringify(evidence).slice(0,3700),
      'TODOS_LOS_MODULOS='+MODULES.map(m=>m.label).join(', '),
      'CAPACIDADES_RELACIONADAS='+aiCapabilitiesForQuery(fullQuery).slice(0,900),
      'REGLAS_DOCUMENTADAS='+operationCatalogForQuery(question).slice(0,700)
    ].join('\n');
    return await r51Model([{role:'system',content:base},...history,{role:'user',content:question.slice(0,1400)}],900);
  }
  window.LDH_AI_R51=Object.freeze({version:'R71',readOnly:false,ask:r51Reason});



  // R58: continuidad de una orden libre entre páginas. Solo selección visual,
  // nunca guardar, eliminar, enviar ni confirmar movimientos automáticamente.
  const R58_PENDING_KEY='ldh_ai_r58_pending_task';

  // R60: agente transversal. Los controles se descubren en el DOM real del módulo.
  // El modelo decide por consulta libre, NO por una lista de preguntas programadas.
  const R60_PENDING='ldh_ai_r60_pending_instruction';
  function r60Controls(){
    const nodes=[...document.querySelectorAll('select,input:not([type="hidden"]),textarea,button,[role="button"],a[href]')];
    return nodes.filter(el=>{
      if(el.closest('#ldhFutureAiDock')||el.disabled||el.getAttribute('aria-disabled')==='true')return false;
      return isModuleVisible(el);
    }).slice(0,220).map((el,index)=>{
      const tag=el.tagName.toLowerCase();
      const label=String(el.labels?.[0]?.textContent||el.getAttribute('aria-label')||el.getAttribute('title')||el.placeholder||el.textContent||el.id||'').replace(/\s+/g,' ').trim().slice(0,110);
      const item={index,element:el,tag,label,type:el.type||'',value:el.value||''};
      if(tag==='select')item.options=[...el.options].filter(o=>o.value&&!o.disabled).slice(0,200).map(o=>({value:String(o.value).slice(0,160),label:String(o.textContent||'').trim().slice(0,160)}));
      return item;
    });
  }
  // R61: continuar una instrucción compuesta después de cargar un selector.
  // La cantidad solo se aplica si se expresa junto al nombre de la opción.
  // R62: el cálculo del módulo es la fuente de verdad del despiece, no una
  // consulta de privilegios administrativos a Firestore.
  function r62CalculationIntent(instruction){
    const q=norm(instruction);
    return /\b(material(?:es)?|barras?|perfiles?|accesorios?|despiece|presupuesto|calcular|calculo)\b/.test(q)&&
      /(?:necesit|precis|hacen falta|cuant|cuanto|cuantos|cuantas|calcula|calcular|requier|\bpara\b|consum)/.test(q);
  }
  // R66: consulta libre con alcance aplicado sobre evidencias, nunca sobre una
  // respuesta prefabricada. El modelo decide que registros son pertinentes; el
  // programa valida las claves y conserva las cifras de su calculo operativo.
  async function r66ScopeEvidence(question, records){
    const keys=records.map(x=>x.key);
    if(!String(question||'').trim())return keys;
    const rules=[
      'Eres un selector de evidencia para Gestión Taller, no un generador de cantidades.',
      'Analiza la PETICION completa y el listado de materiales REALES calculados.',
      'Interpreta restricciones, inclusiones, exclusiones, materiales, unidades y contexto.',
      'En Gestión Taller, si la persona limita a hierro de estructura, selecciona perfiles, barras,',
      'pletinas y otras piezas estructurales de hierro acreditadas. No incluyas tornilleria,',
      'pintura, disolventes o tableros solo porque pertenezcan al mismo concepto.',
      'Por ejemplo, una restriccion de material no equivale a incluir todos los accesorios.',
      'No infieras componentes ausentes ni conviertas unidades.',
      'Devuelve SOLO JSON valido: {"keys":["clave exacta"],"reason":"criterio breve"}.',
      'Incluye unicamente claves del inventario presentado. Si no puedes determinar',
      'con certeza que elementos cumplen el alcance, devuelve {"keys":[],"reason":"alcance ambiguo"}.',
      'Si no hay restriccion de componentes, incluye todas las claves.',
      'PETICION='+String(question).slice(0,700),
      'EVIDENCIA='+JSON.stringify(records.map(x=>({key:x.key,name:x.name,group:x.group,unit:x.unit}))).slice(0,4700)
    ].join('\n');
    const parsed=r51Parse(await r51Model([{role:'system',content:rules},{role:'user',content:String(question).slice(0,700)}],500));
    if(!parsed||!Array.isArray(parsed.keys)||parsed.keys.some(x=>typeof x!=='string'||!keys.includes(x)))throw Error('El alcance del informe no se pudo validar');
    return [...new Set(parsed.keys)];
  }

  // R69: guardar SOLO datos del ultimo calculo que el motor real acaba de verificar.
  // No convertir esta instantanea en Stock ni en recepciones de OT.
  const R69_CALC_KEY='ldh_ai_last_calc_r69';
  function r69StoreCalculation(last,order){
    if(!last||!String(last.concept||last.concepto||'').trim())return;
    const safeQty=o=>Object.fromEntries(Object.entries(o||{})
      .filter(([key,v])=>String(key).length<=150&&Number.isFinite(Number(v))&&Number(v)>0)
      .slice(0,220).map(([key,v])=>[key,Number(v)]));
    const snap={
      concept:String(last.concept||last.concepto).slice(0,160),
      vars:{cantidad:Number(last.vars?.cantidad)},
      lineales:safeQty(last.lineales),
      unidades:safeQty(last.unidades),
      barras:(Array.isArray(last.barras)?last.barras:[]).filter(b=>b&&b.pletina_mm)
        .slice(0,100).map(b=>({name:String(b.name||'').slice(0,150),
          pletina_mm:true,total_mm:Number(b.total_mm||b.mm||0)}))
    };
    if(!Number.isFinite(snap.vars.cantidad)||snap.vars.cantidad<=0)return;
    try{localStorage.setItem(R69_CALC_KEY,JSON.stringify({
      at:Date.now(),order:String(order||'').slice(0,650),last:snap}));}catch(_){}
  }
  function r69RecentCalculation(){
    try{
      const evidence=JSON.parse(localStorage.getItem(R69_CALC_KEY)||'null');
      if(!evidence||Date.now()-Number(evidence.at)>24*60*60*1000)return null;
      const last=evidence.last;
      if(!last||!last.concept||!Number.isFinite(Number(last.vars?.cantidad))||
        !last.lineales||!last.unidades)return null;
      return evidence;
    }catch(_){return null;}
  }
  async function r69RefinesCalculation(order,evidence){
    const q=norm(order);
    if(/\b(?:stock|recibid[oa]s?|reservad[oa]s?|ot[-\s]?\d|compras|fabricacion actual|almacen)\b/.test(q))return false;
    // Una restricción breve, sin pedir otro trabajo, conserva el cálculo anterior.
    // Regla gramatical transversal, no depende de nombres de productos.
    if(q.length<100&&/^(?:solo|solamente|unicamente|sin|excluye|quita|elimina|de esos|de estas|aparte de)\b/.test(q)&&
       !r68OperationalBillOfMaterials(order))return true;
    const context=r51History().slice(-7);
    const system=[
      'Distingue si la nueva frase RESTRINGE O ACLARA los materiales del ultimo calculo',
      'verificado, o si solicita un trabajo, calculo u operacion DIFERENTE.',
      'Una restriccion de un informe anterior conserva su concepto y cantidad.',
      'NUNCA trates cambios de cantidad, un nuevo producto, movimientos de stock,',
      'recepciones ni operaciones de escritura como refinamiento.',
      'Devuelve SOLO JSON: {"refine":true|false}.',
      'ULTIMO_CALCULO='+JSON.stringify({concept:evidence.last.concept,
        cantidad:evidence.last.vars.cantidad,pregunta:evidence.order}).slice(0,700),
      'HISTORIAL='+JSON.stringify(context.map(x=>({role:x.role,content:x.content.slice(0,250)}))).slice(0,2200)
    ].join('\n');
    try{
      const res=r51Parse(await r51Model([{role:'system',content:system},
        {role:'user',content:String(order).slice(0,700)}],330));
      if(typeof res?.refine==='boolean')return res.refine;
    }catch(_){}
    return q.length<90&&/^(?:solo|solamente|unicamente|sin|excluye|quita|elimina|de esos|de estas|aparte de)\b/.test(q);
  }
  async function r62ReportCalculation(question='',priorEvidence=null){
    if(!priorEvidence&&currentModule().id!=='calculo')return false;
    let last=null;
    if(priorEvidence){
      last=priorEvidence.last;
      if(!last||!last.concept||!last.vars){
        addMessage('assistant','No hay un cálculo anterior suficientemente verificado para aplicar la nueva restricción.');return true;
      }
    }else{
      const app=window.App;
      if(!app||typeof app.calculate!=='function'){
        addMessage('assistant','El motor de Cálculo todavía no está disponible. No puedo certificar las cantidades.');return true;
      }
      const concept=document.getElementById('conceptSelect')?.value;
      if(!concept){addMessage('assistant','Estoy en Cálculo, pero falta seleccionar un concepto para obtener los materiales.');return true;}
      try{app.calculate();}catch(e){
        addMessage('assistant','Cálculo ha devuelto un error: '+mdSafe(String(e?.message||e).slice(0,160))+'. No presentaré cantidades no verificadas.');return true;
      }
      last=app.last;
      if(!last||String(last.concept||last.concepto)!==String(concept)){
        addMessage('assistant','No he podido comprobar el resultado del cálculo de este concepto.');return true;
      }
      r69StoreCalculation(last,question);
    }
    const qty=Number(last.vars?.cantidad);
    const name=String(last.concept||last.concepto);
    const line=Object.entries(last.lineales||{}).filter(([_,v])=>Number.isFinite(Number(v))&&Number(v)>0);
    const units=Object.entries(last.unidades||{}).filter(([_,v])=>Number.isFinite(Number(v))&&Number(v)>0);
    const fmtN=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:3});
    const records=[
      ...line.map(([n,v],i)=>({key:'lineal:'+i,name:n,value:Number(v),group:'perfiles y material lineal',unit:'mm'})),
      ...units.map(([n,v],i)=>({key:'unidad:'+i,name:n,value:Number(v),group:'accesorios y unidades',unit:'unidades'}))
    ];
    let allowed;
    try{allowed=new Set(await r66ScopeEvidence(question,records));}
    catch(e){
      addMessage('assistant','El módulo ha calculado los materiales, pero no he podido verificar cuáles cumplen exactamente la restricción de tu consulta. No presentaré un listado mezclado. '+mdSafe(String(e?.message||e).slice(0,130)));
      return true;
    }
    const selected=records.filter(r=>allowed.has(r.key));
    const rows=['**'+(priorEvidence?'Materiales del último cálculo verificado':'Materiales del cálculo operativo')+' · '+mdSafe(name)+'**',
      'Cantidad de trabajos: **'+(Number.isFinite(qty)?fmtN(qty):'no verificada')+'**'];
    if(question)rows.push('Consulta: '+mdSafe(String(question).slice(0,250)));
    if(!selected.length)rows.push('No hay partidas que pueda confirmar dentro del alcance solicitado.');
    const lines=selected.filter(x=>x.key.startsWith('lineal:'));
    const pieces=selected.filter(x=>x.key.startsWith('unidad:'));
    if(lines.length)rows.push('**Material lineal (mm de uso):**',...lines.map(x=>'- '+mdSafe(x.name)+': '+fmtN(x.value)+' mm'));
    if(pieces.length)rows.push('**Material por unidades:**',...pieces.map(x=>'- '+mdSafe(x.name)+': '+fmtN(x.value)));
    const pletinas=(last.barras||[]).filter(x=>x&&x.pletina_mm);
    const bars=lines.filter(x=>!pletinas.some(p=>norm(p.name)===norm(x.name)));
    if(bars.length)rows.push('**Barras comerciales de 6.000 mm (estimación por perfil):**',
      ...bars.map(x=>'- '+mdSafe(x.name)+': '+fmtN(Math.ceil(x.value/6000))+' barras'));
    const includedPletinas=pletinas.filter(p=>lines.some(x=>norm(x.name)===norm(p.name)));
    if(includedPletinas.length)rows.push('**Pletinas (mm reales; compra a decidir en Preparación):**',
      ...includedPletinas.map(x=>'- '+mdSafe(String(x.name))+': '+fmtN(Number(x.total_mm||x.mm||0))+' mm'));
    rows.push((priorEvidence?'Instantánea verificada del último cálculo, no existencias actuales.':'Datos obtenidos del módulo Cálculo y filtrados según la petición.')+' No se ha creado pedido, recibido material ni modificado Stock.');
    addMessage('assistant',rows.join('\n'));
    return true;
  }
  function r61RequestedQuantity(instruction,optionLabel){
    const q=norm(instruction),first=norm(optionLabel).split(' ')[0];
    if(!first||first.length<3)return null;
    const numbers={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,
      siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,
      quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20};
    const word=first.replace(/s$/,'');
    const rx=new RegExp('(?:^|\\s)(\\d{1,3}|'+Object.keys(numbers).join('|')+')\\s+'+word+'(?:s|es)?\\b');
    const match=q.match(rx);
    if(!match)return null;
    const value=/^\d+$/.test(match[1])?Number(match[1]):numbers[match[1]];
    return Number.isSafeInteger(value)&&value>=1&&value<=999?value:null;
  }
  function r61ApplyQuantity(instruction,optionLabel){
    const desired=r61RequestedQuantity(instruction,optionLabel);
    if(desired===null)return {requested:false,ok:true};
    // No alterar campos ocultos, negativos ni de otros formularios.
    const controls=[...document.querySelectorAll('input[type="number"]')]
      .filter(el=>isModuleVisible(el)&&!el.disabled&&
        (norm(el.id)==='var_cantidad'||norm(el.name)==='cantidad'||
         norm(el.labels?.[0]?.textContent||'')==='cantidad'));
    if(controls.length!==1)return {requested:true,ok:false};
    const input=controls[0];
    if(input.min!==''&&desired<Number(input.min))return {requested:true,ok:false};
    if(input.max!==''&&desired>Number(input.max))return {requested:true,ok:false};
    input.value=String(desired);
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.dispatchEvent(new Event('change',{bubbles:true}));
    return {requested:true,ok:Number(input.value)===desired,value:desired};
  }
  function r61SelectionMessage(instruction,label){
    const qty=r61ApplyQuantity(instruction,label);
    if(qty.requested&&qty.ok)return 'He cargado **'+mdSafe(label)+'** y establecido **cantidad '+qty.value+'**. He actualizado los campos del cálculo; no he generado ni enviado pedidos.';
    if(qty.requested&&!qty.ok)return 'He cargado **'+mdSafe(label)+'**, pero **no he podido establecer la cantidad solicitada**. Revisa el campo de cantidad; la orden no está completa.';
    return 'He cargado **'+mdSafe(label)+'**. No se ha guardado ni enviado ningún pedido.';
  }
  // R63: coincidencia semantica de conceptos usando SOLO opciones cargadas.
  // Ignora articulos/preposiciones, pero exige todas las palabras del concepto
  // en el mismo orden y una coincidencia unica. No inventa conceptos.
  function r63ConceptTokens(value){
    const stop=new Set(['de','del','la','las','el','los','un','una','unos','unas','para','por','en','al']);
    return norm(value).split(/\s+/).filter(x=>x&&!stop.has(x));
  }
  function r63MatchOption(question,label){
    const asked=r63ConceptTokens(question),target=r63ConceptTokens(label);
    if(target.length<1||asked.length<target.length||target.some(w=>w.length<3))return false;
    for(let pos=0;pos<=asked.length-target.length;pos++){
      if(target.every((word,i)=>asked[pos+i]===word))return true;
    }
    return false;
  }
  function r60DirectSelect(instruction,controls){
    const q=norm(instruction);
    if(!/\b(abre|abrir|abreme|selecciona|carga|elige|muestra|busca)\b/.test(q)&&!r62CalculationIntent(instruction))return false;
    const candidates=[];
    for(const control of controls){
      if(control.tag!=='select')continue;
      for(const option of control.options||[]){
        const name=norm(option.label);
        if(name.length>=5&&(q.includes(name)||r63MatchOption(instruction,option.label))){
          candidates.push({control,option,length:r63ConceptTokens(name).length});
        }
      }
    }
    candidates.sort((a,b)=>b.length-a.length);
    if(!candidates.length)return false;
    const best=candidates.filter(c=>c.length===candidates[0].length);
    if(best.length!==1){
      addMessage('assistant','Hay varios conceptos que coinciden con la petición. No he seleccionado ninguno.');
      return true;
    }
    const {control,option}=best[0],el=control.element;
    el.value=option.value;
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
    if(el.value!==option.value)return false;
    addMessage('assistant',r61SelectionMessage(instruction,option.label));
    if(r62CalculationIntent(instruction))r62ReportCalculation(instruction);
    return true;
  }
  async function r60Act(instruction,{resume=false}={}){
    const module=currentModule();
    const controls=r60Controls();
    if(r60DirectSelect(instruction,controls))return true;
    if(module.id==='calculo'&&r62CalculationIntent(instruction))return r62ReportCalculation(instruction);
    if(!controls.length){addMessage('assistant','No encuentro controles operativos verificables en '+mdSafe(module.label)+'. No he realizado ninguna operación.');return true;}
    const safe=controls.map(({index,tag,label,type,value,options})=>({index,tag,label,type,value:String(value).slice(0,75),options}));
    const system='Eres un planificador de UNA acción de interfaz para el módulo actual de Gestión Taller. '+
      'Interpreta libremente la intención, incluso con transcripciones de voz y contexto de conversación. '+
      'Solo puedes elegir controles enumerados en la instantánea REAL de este módulo. '+
      'Devuelve SOLO JSON {"operation":"none|select|fill|click","index":numero,"value":"texto","reason":"breve","intent":"action|question"}. '+
      'Si la petición solo busca una explicación o dato sin control adecuado usa operation none, intent question. '+
      'Si requiere varios pasos elige el primero. NO inventes controles, opciones ni resultados. '+
      'Para cargar un concepto selecciona el select y la opción correspondiente. '+
      'No hagas click en guardar, borrar, recibir, enviar o similares sin confirmación. '+
      'Módulo '+module.label+'. Controles: '+JSON.stringify(safe).slice(0,17000);
    let plan;
    try{
      const raw=await r51Model([{role:'system',content:system},...r51History().slice(-4),
        {role:'user',content:String(instruction).slice(0,650)}],480);
      plan=r51Parse(raw);
    }catch(e){
      if(!resume)return false;
      addMessage('assistant','No he podido interpretar los controles de '+mdSafe(module.label)+': '+mdSafe(String(e?.message||e).slice(0,170))+'. No he realizado cambios.');
      return true;
    }
    if(!plan||plan.operation==='none'||plan.intent==='question')return false;
    if(!['select','fill','click'].includes(plan.operation)||!Number.isInteger(plan.index)){
      addMessage('assistant','El plan de la IA no identifica una operación segura. No se ha ejecutado.');return true;
    }
    const selected=controls.find(x=>x.index===plan.index);
    if(!selected||!isModuleVisible(selected.element)||selected.element.disabled){
      addMessage('assistant','El control solicitado no está disponible en esta pantalla. No se ha ejecutado.');return true;
    }
    const el=selected.element,rawValue=String(plan.value||'').trim();
    if(plan.operation==='select'){
      if(selected.tag!=='select'){addMessage('assistant','La IA eligió un control que no es un selector. No se ha ejecutado.');return true;}
      const options=selected.options||[];
      const wanted=norm(rawValue);
      const exact=options.filter(o=>norm(o.value)===wanted||norm(o.label)===wanted);
      const matches=exact.length?exact:options.filter(o=>norm(o.label).includes(wanted)&&wanted.length>2);
      if(matches.length!==1){addMessage('assistant',matches.length?'Hay varias opciones compatibles; necesito identificar una sola antes de seleccionarla.':'No existe una opción compatible en el selector actual.');return true;}
      el.value=matches[0].value;
      el.dispatchEvent(new Event('input',{bubbles:true}));
      el.dispatchEvent(new Event('change',{bubbles:true}));
      await new Promise(resolve=>setTimeout(resolve,180));
      addMessage('assistant',el.value===matches[0].value?r61SelectionMessage(instruction,matches[0].label):'No se ha podido verificar la selección; no afirmo que se haya completado.');
      if(el.value===matches[0].value&&r62CalculationIntent(instruction))r62ReportCalculation(instruction);
      return true;
    }
    if(plan.operation==='fill'){
      if(!['input','textarea'].includes(selected.tag)||['submit','button','checkbox','radio','file','password'].includes(selected.type)){
        addMessage('assistant','El campo no permite una edición de texto segura desde el asistente.');return true;
      }
      if(!rawValue||rawValue.length>500){addMessage('assistant','No hay un valor concreto y válido para rellenar.');return true;}
      const ok=window.confirm('Asistente IA · '+module.label+'\\n\\n¿Rellenar el campo «'+selected.label+'» con «'+rawValue.slice(0,140)+'»?\\n\\nNo se pulsará Guardar.');
      if(!ok){addMessage('assistant','Edición cancelada; no he cambiado el campo.');return true;}
      el.value=rawValue;
      el.dispatchEvent(new Event('input',{bubbles:true}));
      el.dispatchEvent(new Event('change',{bubbles:true}));
      addMessage('assistant',el.value===rawValue?'Campo **'+mdSafe(selected.label)+'** rellenado; no he guardado los cambios.':'No he podido verificar el valor del campo.');
      return true;
    }
    if(plan.operation==='click'){
      if(!['button','a'].includes(selected.tag)&&el.getAttribute('role')!=='button'){
        addMessage('assistant','El control indicado no admite una pulsación verificada.');return true;
      }
      const label=selected.label||'control sin nombre';
      const ok=window.confirm('Asistente IA · '+module.label+'\\n\\nLa orden requiere pulsar: «'+label.slice(0,140)+'».\\nEsto puede modificar datos reales del taller. ¿Confirmas la pulsación?');
      if(!ok){addMessage('assistant','Acción cancelada. No he pulsado «'+mdSafe(label)+'».');return true;}
      // Los enlaces navegan; no se interceptan las validaciones propias del módulo.
      el.click();
      addMessage('assistant','He pulsado **'+mdSafe(label)+'**. Debes comprobar el resultado en el módulo: esta pulsación por sí sola no certifica que la operación se haya guardado.');
      return true;
    }
    return false;
  }
  function r60ResumePending(){
    let task;
    try{task=JSON.parse(sessionStorage.getItem(R60_PENDING)||'null');sessionStorage.removeItem(R60_PENDING);}catch(_){return;}
    if(!task||task.module!==currentModule().id||Date.now()-task.time>120000)return;
    let tries=0;
    const go=async()=>{
      const controls=r60Controls();
      const hasSelectableOptions=controls.some(c=>c.tag==='select'&&(c.options||[]).length>0);
      const needsSelection=/\b(abre|abrir|abreme|selecciona|carga|elige|muestra|busca)\b/.test(norm(task.text));
      const hasSelect=controls.some(c=>c.tag==='select');
      if((controls.length<3||(needsSelection&&hasSelect&&!hasSelectableOptions))&&tries++<24){setTimeout(go,500);return;}
      setBusy(true,'IA R63 · continuando la orden en '+currentModule().label);
      try{
        const handled=await r60Act(task.text,{resume:true});
        if(!handled)addMessage('assistant','He abierto '+mdSafe(currentModule().label)+', pero la instrucción restante no corresponde a un control verificable. No he ejecutado cambios.');
      }catch(e){addMessage('error','No he podido continuar la operación: '+String(e?.message||e).slice(0,180));}
      finally{setBusy(false);}
    };
    setTimeout(go,650);
  }

  // R64: agente común, basado en el estado real de cada módulo. No contiene
  // preguntas prefijadas ni interpreta nombres de conceptos como comandos fijos.
  const R64_PENDING_KEY='ldh_ai_r64_active_task';
  // R65: módulo operativo como fuente de verdad. Este adaptador es una de las
  // capacidades verificadas del agente transversal, no una respuesta fija.
  async function r65VerifiedCalculation(order,force=false){
    if(currentModule().id!=='calculo'||(!force&&!r62CalculationIntent(order)&&!r68OperationalBillOfMaterials(order)))return false;
    const app=window.App,select=document.getElementById('conceptSelect');
    if(!app||typeof app.calculate!=='function'||!select||!select.options.length){
      addMessage('assistant','Cálculo aún no ha cargado sus conceptos y motor. No puedo informar cantidades fiables.');
      return true;
    }
    const choices=[...select.options].filter(o=>o.value&&o.value!=='__LDH_VARIABLE_SNAPSHOT_V1__'&&!o.disabled);
    const words=norm(order);
    const matches=choices.filter(o=>words.includes(norm(o.textContent))||r63MatchOption(order,o.textContent));
    const sorted=matches.sort((a,b)=>r63ConceptTokens(b.textContent).length-r63ConceptTokens(a.textContent).length);
    const longest=sorted.length?r63ConceptTokens(sorted[0].textContent).length:0;
    const unique=sorted.filter(o=>r63ConceptTokens(o.textContent).length===longest);
    if(unique.length>1){
      addMessage('assistant','La petición coincide con varios conceptos del catálogo. No he calculado cantidades para evitar elegir el equivocado.');
      return true;
    }
    let chosen=unique[0]||null;
    if(!chosen){
      try{chosen=await r68SemanticConcept(order,choices);}
      catch(e){
        addMessage('assistant','No puedo verificar qué concepto corresponde a la consulta: '+
          mdSafe(String(e?.message||e).slice(0,120)));return true;
      }
    }
    if(!chosen){
      addMessage('assistant','No hay un concepto del catálogo que coincida de forma inequívoca. No he calculado ni usado la selección anterior.');
      return true;
    }
    if(!chosen||!chosen.value){
      addMessage('assistant','No hay un concepto seleccionado para calcular materiales.');
      return true;
    }
    if(select.value!==chosen.value){
      select.value=chosen.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    }
    if(select.value!==chosen.value||norm(app.concept?.name||'')!==norm(chosen.textContent)){
      addMessage('assistant','No se ha podido comprobar que Cálculo cargara el concepto solicitado. No he emitido el despiece.');
      return true;
    }
    const required=r61RequestedQuantity(order,chosen.textContent);
    if(required!==null){
      const input=document.getElementById('var_cantidad');
      if(!input||input.disabled||input.type!=='number'){
        addMessage('assistant','He cargado el concepto, pero no está disponible el campo cantidad. No he emitido un cálculo con cantidad incorrecta.');
        return true;
      }
      if((input.min!==''&&required<Number(input.min))||(input.max!==''&&required>Number(input.max))){
        addMessage('assistant','La cantidad solicitada no es válida para este concepto. No he calculado materiales.');
        return true;
      }
      input.value=String(required);
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
      if(Number(input.value)!==required){
        addMessage('assistant','La cantidad solicitada no ha quedado establecida. No he emitido un informe parcial.');
        return true;
      }
    }
    try{app.calculate();}catch(e){
      addMessage('assistant','El motor de Cálculo no pudo ejecutar la operación: '+mdSafe(String(e?.message||e).slice(0,180)));
      return true;
    }
    const last=app.last,actualQty=Number(last?.vars?.cantidad);
    if(!last||norm(last.concept||last.concepto||'')!==norm(chosen.textContent)||
       (required!==null&&actualQty!==required)){
      addMessage('assistant','El resultado no coincide con el concepto o la cantidad solicitados. No se ha presentado como válido.');
      return true;
    }
    return r62ReportCalculation(order);
  }

  // R67: enrutador transversal. El lenguaje natural decide el plan, los
  // conectores existentes aportan evidencia, y las acciones pasan por el módulo.
  const R67_SOURCES=new Set([
    'agenda','herramientas','nesting','cobertura','conocimiento','ferreteria',
    'tableros','calculo','configuracion','ubicaciones','pintura','almacen',
    'stock','preparacion','fabricacion'
  ]);

  // R68: reconocer peticiones de materiales para PRODUCIR un concepto,
  // sin confundirlas con movimientos, compras ni existencias de una OT.
  function r68OperationalBillOfMaterials(order){
    const q=norm(order);
    if(!q||/\b(?:ot[-\s]?\d|orden(?:es)? de trabajo)\b/.test(q))return false;
    if(/\b(?:recibid[oa]s?|reservad[oa]s?|stock|existencias|asignad[oa]s?|consumid[oa]s?|entregad[oa]s?|pendientes?|faltan?|retrasad[oa]s?)\b/.test(q))return false;
    const material=/\b(?:material(?:es)?|hierro|metal(?:es)?|acero|barras?|perfiles?|piezas?|despiece|chapas?)\b/.test(q);
    const purpose=/\b(?:hacer|fabricar|construir|montar|producir|elaborar)\b/.test(q)||
      /\b(?:calcula|calcular|calculo|despiece)\b/.test(q);
    const demand=/(?:necesit|precis|hace falta|hacen falta|requier|cuant|cuanto|cuantos|cuantas|calcula|calcular|dime|dame)/.test(q);
    // R71: pedir los materiales necesarios PARA un producto es cálculo,
    // aunque no se pronuncie «fabricar» o «hacer». No depende del catálogo.
    const destination=/\b(?:para|destinad[oa]s? a|correspondientes? a)\b/.test(q);
    return material&&demand&&(purpose||destination);
  }
  // Resolucion semantica sobre opciones REALES; nunca reutiliza un concepto
  // que hubiese quedado seleccionado si no guarda relacion con la pregunta.
  async function r68SemanticConcept(order,choices){
    const q=new Set(r63ConceptTokens(order));
    const ranked=choices.map(o=>{
      const t=r63ConceptTokens(o.textContent).filter(w=>w.length>2);
      return {option:o,score:t.filter(w=>q.has(w)||q.has(w.replace(/s$/,''))||q.has(w+'s')).length};
    }).sort((a,b)=>b.score-a.score);
    const max=ranked[0]?.score||0;
    const options=(max?ranked.filter(x=>x.score>0):ranked).slice(0,95)
      .map(x=>({value:x.option.value,label:String(x.option.textContent).trim()}));
    const rules=[
      'Identifica un UNICO concepto correspondiente al producto de la peticion.',
      'Solo puede seleccionarse un valor literal del catalogo real.',
      'Si la referencia no es inequívoca devuelve {"value":null}. No inventes.',
      'Devuelve SOLO JSON: {"value":"valor existente"} o {"value":null}.',
      'CONSULTA='+String(order).slice(0,500),
      'CONCEPTOS='+JSON.stringify(options).slice(0,4800)
    ].join('\n');
    const parsed=r51Parse(await r51Model([{role:'system',content:rules},
      {role:'user',content:order}],420));
    if(typeof parsed?.value!=='string')return null;
    const found=choices.filter(o=>o.value===parsed.value);
    return found.length===1?found[0]:null;
  }
  async function r67Intent(order){
    const request=String(order||'').slice(0,800);
    const history=r51History().slice(-4);
    const system=[
      'Eres el PLANIFICADOR GENERAL de Gestión Taller. No hay preguntas predefinidas.',
      'Interpreta objetivo, restricciones de inclusion y exclusion, referencias OT, empresa,',
      'estado, temporalidad, material y unidades; conserva los datos del historial.',
      'Distingue entre consulta de datos de servidor, explicación, cálculo operativo,',
      'navegación y operaciones que alteran datos.',
      'Devuelve SOLO JSON: {"intent":"query|explain|calculate|operate|navigate",',
      '"sources":["id"],"module":"id","scope":"restricciones relevantes","reason":"motivo breve"}.',
      'query: elige entre 1 y 3 fuentes autoritativas del catálogo; usa varias si la pregunta cruza módulos.',
      'explain: conceptos/procedimientos, puede consultar conocimiento; no inventar funcionalidades.',
      'calculate: solicitar cálculo real de un concepto actual, no el plano guardado.',
      'operate: modificar algo en el módulo real. navigate: abrir un módulo.',
      'NO clasifiques como operate una petición que solo solicita un informe.',
      'Catálogo de fuentes='+JSON.stringify([...R67_SOURCES]),
      'Módulos='+JSON.stringify(MODULES.map(x=>({id:x.id,label:x.label}))),
      'Pantalla actual='+currentModule().id
    ].join('\n');
    const plan=r51Parse(await r51Model([{role:'system',content:system},...history,
      {role:'user',content:request}],450));
    if(!plan||!['query','explain','calculate','operate','navigate'].includes(plan.intent))
      throw Error('El planificador no ha podido determinar el objetivo');
    const ids=[...new Set(Array.isArray(plan.sources)?plan.sources:[])]
      .filter(x=>typeof x==='string'&&R67_SOURCES.has(x)).slice(0,3);
    if(r68OperationalBillOfMaterials(request)&&plan.intent!=='operate'){
      plan.intent='calculate';plan.module='calculo';plan.sources=[];
    }
    if(plan.intent==='query'&&!ids.length)throw Error('Falta una fuente de datos identificada');
    return {intent:plan.intent,sources:ids,module:String(plan.module||''),
      scope:String(plan.scope||'').slice(0,350),reason:String(plan.reason||'').slice(0,160)};
  }
  async function r67ServerAnswer(order,plan){
    const reads=await Promise.all(plan.sources.map(async source=>{
      try{
        const evidence=await r51Lookup({source,query:order});
        return {source,verified:evidence?.verificado===true,
          evidence:evidence||{verificado:false,nota:'La fuente no ha devuelto datos'}};
      }catch(e){
        return {source,verified:false,evidence:{verificado:false,
          nota:'Error en la lectura del servidor',error:String(e?.code||e?.message||e).slice(0,150)}};
      }
    }));
    const usable=reads.filter(x=>x.verified);
    if(!usable.length){
      addMessage('assistant','No he podido verificar en el servidor la información necesaria para responder. '+
        reads.map(x=>mdSafe(x.source)+': '+mdSafe(x.evidence?.nota||x.evidence?.error||'sin datos')).join('; ')+
        '. No voy a sustituirla por valores supuestos.');
      return true;
    }
    const compact=reads.map(x=>({source:x.source,verified:x.verified,
      data:JSON.stringify(x.evidence).slice(0,2100)}));
    const system=[
      'Eres analista de Gestión Taller. Responde en español usando SOLO los datos',
      'que realmente están acreditados en EVIDENCIA. No supongas datos ni estados.',
      'Las cifras y las unidades nunca pueden inventarse, sumarse de manera incompatible',
      'ni confundirse entre empresas, referencias o negro/galvanizado.',
      'Respeta restricciones positivas y negativas del usuario. Si pide solo una clase',
      'de material, no añadas accesorios de otras clases. No rellenes huecos.',
      'Diferencia físico, reservado, asignado, disponible, pedido, recibido y consumido.',
      'Distingue datos actuales de respaldos; explica cuando una fuente es parcial.',
      'Si faltan datos críticos, muestra únicamente lo verificado y la limitación.',
      'No interpretes una consulta como autorización para modificar datos.',
      'RESTRICCIONES='+plan.scope,
      'EVIDENCIA='+JSON.stringify(compact).slice(0,5900)
    ].join('\n');
    try{
      const ans=await r51Model([{role:'system',content:system},
        {role:'user',content:String(order).slice(0,800)}],1000);
      addMessage('assistant',ans||'No hay una respuesta sustentada por las fuentes disponibles.');
    }catch(e){
      addMessage('assistant','Los lectores consultaron el servidor, pero el modelo no pudo elaborar una respuesta verificable. '+mdSafe(String(e?.message||e).slice(0,150)));
    }
    return true;
  }
  async function r67Agent(order,previous=[]){
    // Reanudaciones de la misma tarea no deben clasificarse otra vez en cada página.
    if(previous.length)return r64Agent(order,previous);
    const prior=r69RecentCalculation();
    if(prior&&await r69RefinesCalculation(order,prior))
      return r62ReportCalculation(order,prior);
    let plan;
    try{plan=await r67Intent(order);}
    catch(e){
      if(r68OperationalBillOfMaterials(order)){
        plan={intent:'calculate',sources:[],module:'calculo',scope:'despiece real',reason:'fabricacion de concepto'};
      }else{
        addMessage('assistant','No he podido interpretar con seguridad la petición global: '+
          mdSafe(String(e?.message||e).slice(0,150))+'. No he realizado cambios.');
        return true;
      }
    }
    if(plan.intent==='query')return r67ServerAnswer(order,plan);
    if(plan.intent==='explain'){
      // El lector documentado distingue capacidades implementadas de pendientes.
      return r67ServerAnswer(order,{...plan,sources:plan.sources.length?plan.sources:['conocimiento']});
    }
    if(plan.intent==='calculate'){
      if(currentModule().id!=='calculo'){
        try{
          sessionStorage.setItem(R64_PENDING_KEY,JSON.stringify({order,
            previous:[{step:'enrutamiento',result:'cálculo operativo'}],
            module:'calculo',ts:Date.now()}));
        }catch(e){
          addMessage('assistant','No puedo mantener la instrucción al cambiar de módulo. No he calculado nada.');
          return true;
        }
        addMessage('assistant','Abriendo **Cálculo** para obtener cantidades del motor real y respetar las restricciones de la petición.');
        setTimeout(()=>navigate('calculo'),180);
        return true;
      }
      return r64Agent(order,[{step:'enrutamiento',result:'cálculo operativo'}]);
    }
    if(plan.intent==='navigate'&&MODULES.some(x=>x.id===plan.module)&&plan.module!==currentModule().id){
      addMessage('assistant','Abriendo **'+mdSafe(MODULES.find(x=>x.id===plan.module).label)+'**.');
      setTimeout(()=>navigate(plan.module),180);
      return true;
    }
    if(plan.intent==='operate'&&MODULES.some(x=>x.id===plan.module)&&plan.module!==currentModule().id){
      try{sessionStorage.setItem(R64_PENDING_KEY,JSON.stringify({order,
        previous:[{step:'enrutamiento',result:plan.module}],
        module:plan.module,ts:Date.now()}));}
      catch(e){addMessage('assistant','No he podido conservar la orden para la operación entre módulos.');return true;}
      addMessage('assistant','Abriendo **'+mdSafe(MODULES.find(x=>x.id===plan.module).label)+'** para trabajar con sus controles reales.');
      setTimeout(()=>navigate(plan.module),180);
      return true;
    }
    return r64Agent(order);
  }

  async function r64Agent(order,previous=[]){
    const completed=Array.isArray(previous)?previous.slice(-6):[];
    const original=String(order||'').slice(0,800);
    for(let step=0;step<6;step++){
      const module=currentModule(),controls=r60Controls();
      const routedToCalculation=completed.some(x=>x.step==='enrutamiento'&&x.result==='cálculo operativo');
      if(module.id==='calculo'&&(routedToCalculation||r62CalculationIntent(original)||r68OperationalBillOfMaterials(original)))
        return r65VerifiedCalculation(original,true);
      const visible=controls.map(x=>({
        index:x.index,tag:x.tag,label:x.label,type:x.type,
        value:String(x.value||'').slice(0,100),
        options:x.tag==='select'?(x.options||[]).slice(0,110):undefined
      }));
      const system=[
        'Eres un PLANIFICADOR DE ACCIONES para todo Gestión Taller. Interpreta la petición libre en español, no hay preguntas predefinidas.',
        'Elige un paso por respuesta; devolver SOLO JSON válido:',
        '{"kind":"navigate|select|fill|click|read|done","module":"id","index":0,"value":"valor","reply":"mensaje breve"}',
        'navigate SOLO para uno de los módulos del listado; select/fill/click SOLO para índices de controles actuales.',
        'Para consultas informativas, usa read cuando la información esté visible o disponible en el módulo y done cuando falten permisos/datos.',
        'Para peticiones de varios pasos, continúa hasta completar todos los pasos, verificando cada resultado.',
        'Si el usuario especifica concepto y cantidad, seleccionar concepto y asignar cantidad ANTES de leer resultados.',
        'No asumas que navegar o seleccionar equivale a haber terminado una orden compuesta.',
        'No inventes valores de materiales, estados de OT, recepciones ni registros de servidor.',
        'No fuerces operaciones no disponibles ni esquives los permisos propios de cada módulo.',
        'Si el usuario consulta cantidad de materiales, la ruta del cálculo operativo está en el módulo calculo, no en documentos administrativos.',
        'No pulses Guardar, Enviar, Recibir, Eliminar o movimiento sin consentimiento del usuario.',
        'Cuando la tarea esté completa, responde done. Cuando la petición sea solo consulta verbal, utiliza read o done.',
        'MÓDULO_ACTUAL='+module.id,
        'MÓDULOS_DISPONIBLES='+JSON.stringify(MODULES.map(({id,label})=>({id,label}))),
        'PASOS_VERIFICADOS='+JSON.stringify(completed),
        'CONTROLES_VISIBLES='+JSON.stringify(visible).slice(0,3900),
        'DATOS_DE_PANTALLA='+JSON.stringify(visibleSnapshot()).slice(0,500)
      ].join('\n');
      let plan;
      try{plan=r51Parse(await r51Model([{role:'system',content:system},
        {role:'user',content:original}],500));}
      catch(e){addMessage('assistant','No puedo planificar el siguiente paso: '+mdSafe(String(e?.message||e).slice(0,120))+'. No he realizado otra operación.');return true;}
      if(!plan||!['navigate','select','fill','click','read','done'].includes(plan.kind)){
        addMessage('assistant','No hay un siguiente paso suficientemente identificado. Las operaciones previas, si existen, se mantienen sin cambios adicionales.');return true;
      }
      if(plan.kind==='done'){
        const msg=String(plan.reply||'No se han solicitado más acciones.').slice(0,450);
        addMessage('assistant',msg);
        return true;
      }
      if(plan.kind==='navigate'){
        const dest=MODULES.find(x=>x.id===plan.module);
        if(!dest){addMessage('assistant','El destino propuesto no existe en el catálogo de módulos. No se ha ejecutado.');return true;}
        if(dest.id===module.id){completed.push({step:'navegación',result:'ya en '+module.label});continue;}
        try{sessionStorage.setItem(R64_PENDING_KEY,JSON.stringify({order:original,previous:[...completed,{step:'navegar',result:dest.label}],module:dest.id,ts:Date.now()}));}catch(e){
          addMessage('assistant','No puedo conservar la orden durante el cambio de módulo: '+mdSafe(String(e?.message||e))+'.');return true;
        }
        addMessage('assistant','Abriendo **'+mdSafe(dest.label)+'** para continuar la operación…');
        setTimeout(()=>navigate(dest.id),180);
        return true;
      }
      if(plan.kind==='read'){
        if(module.id==='calculo'&&r62CalculationIntent(original)&&window.App?.last){
          return r62ReportCalculation(original);
        }
        const snapshot=visibleSnapshot();
        const data={module:module.label,fields:visible.filter(x=>['input','textarea','select'].includes(x.tag)&&x.type!=='password').slice(0,60),
          screen:snapshot};
        try{
          const explanation=await r51Model([{role:'system',content:
            'Responde únicamente con hechos presentes en los datos reales de la pantalla. No inventes cantidades ni registros no visibles. Si no hay información suficiente, dilo. DATOS='+JSON.stringify(data).slice(0,7500)},
            {role:'user',content:original}],800);
          addMessage('assistant',explanation||'No hay datos visibles suficientes para responder con certeza.');
        }catch(e){addMessage('assistant','No he podido interpretar los datos visibles. '+mdSafe(String(e?.message||e).slice(0,100)));}
        return true;
      }
      const c=controls.find(x=>x.index===Number(plan.index));
      if(!c||!isModuleVisible(c.element)||c.element.disabled){
        addMessage('assistant','El control requerido no está disponible ahora en '+mdSafe(module.label)+'. No se ha ejecutado ese paso.');return true;
      }
      const el=c.element, value=String(plan.value??'').trim();
      if(plan.kind==='select'){
        if(c.tag!=='select'||!value){addMessage('assistant','La operación de selección no identifica un valor válido.');return true;}
        const target=norm(value),opts=c.options||[];
        const exact=opts.filter(x=>norm(x.value)===target||norm(x.label)===target);
        const match=exact.length?exact:opts.filter(x=>r63MatchOption(value,x.label)||r63MatchOption(original,x.label));
        if(match.length!==1){addMessage('assistant','El selector no tiene una opción única verificable para «'+mdSafe(value)+'». No he cambiado ese campo.');return true;}
        if(el.value===match[0].value){
          completed.push({step:'seleccionar',field:c.label,value:match[0].label,result:'ya seleccionado'});continue;
        }
        el.value=match[0].value;
        el.dispatchEvent(new Event('input',{bubbles:true}));
        el.dispatchEvent(new Event('change',{bubbles:true}));
        if(el.value!==match[0].value){addMessage('assistant','No se confirmó la selección del concepto u opción.');return true;}
        completed.push({step:'seleccionar',field:c.label,value:match[0].label,result:'verificado'});
        await new Promise(resolve=>setTimeout(resolve,220));continue;
      }
      if(plan.kind==='fill'){
        if(!['input','textarea'].includes(c.tag)||['password','file','hidden','checkbox','radio','button','submit'].includes(c.type)||!value||value.length>350){
          addMessage('assistant','No puedo rellenar el campo propuesto con seguridad.');return true;
        }
        if(el.value===value){completed.push({step:'rellenar',field:c.label,value,result:'ya establecido'});continue;}
        const ok=window.confirm('Asistente IA · '+module.label+'\n\n¿Establecer «'+c.label+'» en «'+value.slice(0,150)+'»?');
        if(!ok){addMessage('assistant','Has cancelado la modificación del campo; la orden queda incompleta.');return true;}
        el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));
        if(String(el.value)!==value){addMessage('assistant','No se pudo verificar el valor del campo.');return true;}
        completed.push({step:'rellenar',field:c.label,value,result:'verificado'});
        await new Promise(resolve=>setTimeout(resolve,160));continue;
      }
      if(plan.kind==='click'){
        if(!['button','a'].includes(c.tag)&&el.getAttribute('role')!=='button'){
          addMessage('assistant','El control no admite una pulsación verificada.');return true;
        }
        const ok=window.confirm('Asistente IA · '+module.label+'\n\n¿Pulsar «'+c.label.slice(0,120)+'»? Puede modificar datos reales.');
        if(!ok){addMessage('assistant','Pulsación cancelada. No se ha completado la orden.');return true;}
        el.click();
        completed.push({step:'pulsar',field:c.label,result:'clic enviado, efecto sin verificar'});
        addMessage('assistant','He enviado la pulsación «'+mdSafe(c.label)+'». La operación queda **pendiente de verificación**: comprueba el estado final en el módulo. No afirmaré que se haya guardado, recibido o movido hasta disponer de una lectura autoritativa posterior.');
        return true;
      }
    }
    addMessage('assistant','He alcanzado el límite de pasos seguros de una operación. Revisa los cambios aplicados; no he ejecutado ninguna operación adicional.');
    return true;
  }
  function r64Resume(){
    let task=null;
    try{task=JSON.parse(sessionStorage.getItem(R64_PENDING_KEY)||'null');sessionStorage.removeItem(R64_PENDING_KEY);}catch(_){}
    if(!task||task.module!==currentModule().id||Date.now()-Number(task.ts)>120000)return;
    let attempts=0;
    const go=async()=>{
      const live=r60Controls();
      const selectCount=live.filter(c=>c.tag==='select').length;
      const hasOptions=live.some(c=>c.tag==='select'&&(c.options||[]).length>0);
      if((live.length<3||(selectCount>0&&!hasOptions))&&attempts++<28){setTimeout(go,400);return;}
      if(state.busy&&attempts++<28){setTimeout(go,400);return;}
      setBusy(true,'IA · continuando la orden…');
      try{await r67Agent(task.order,task.previous);}finally{setBusy(false);}
    };
    setTimeout(go,700);
  }

  async function send(textValue){
    const value=text(textValue).trim();
    if(!value||state.busy)return;
    input.value='';
    addMessage('user',value);
    if(/(?:version del asistente|que version (?:del asistente|de ia|estas ejecutando))/.test(norm(value))){
      addMessage('assistant','Estás utilizando **R71**, el asistente común de Gestión Taller.');
      return;
    }
    setBusy(true,'IA R71 · planificando en el módulo real…');
    try{await r67Agent(value);}
    catch(e){addMessage('error','La operación no se ha podido completar: '+String(e?.message||e).slice(0,220));}
    finally{setBusy(false);}
  }

  async function refreshHealth(){
    try{
      const h=await bridge('/health',null,'GET');
      state.health=h;
      const model=text(h?.model||EXPECTED_MODEL).replace('openai/','');
      if(h?.hasKey){
        if(!state.history.length)resetMessages('');
        setStatus('IA central · '+model+' · '+(window.__LDH_AI_GLOBAL_MODULE__?.().label||'Gestión Taller')+' · en línea','ok');
        if(micNote)micNote.textContent='Whisper Large V3 · español ES · mantén pulsado para hablar';
      }else{
        if(!state.history.length)resetMessages('');
        setStatus('Asistente local · Groq sin clave','ok');
      }
    }catch(e){
      if(!state.history.length)resetMessages('');
      setStatus('Asistente local · Groq no disponible','ok');
    }
  }

  document.querySelectorAll('[data-ia-prompt]').forEach(btn=>btn.addEventListener('click',()=>send(btn.getAttribute('data-ia-prompt')||'')));
  document.querySelectorAll('[data-ia-local-action]').forEach(btn=>btn.addEventListener('click',()=>sendLocalHelp(btn.getAttribute('data-ia-local-action')||'',btn.getAttribute('data-ia-local-label')||btn.textContent||'')));
  document.querySelectorAll('[data-ia-open-module]').forEach(btn=>btn.addEventListener('click',()=>openModuleLocal(btn.getAttribute('data-ia-open-module')||'',btn.getAttribute('data-ia-local-label')||btn.textContent||'')));
  sendBtn.addEventListener('click',()=>send(input.value));
  if(clearBtn)clearBtn.addEventListener('click',clearConversation);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(input.value);}});


  // Se recopilan nombres de conceptos verificados; NO hay correcciones
  // programadas para productos concretos.
  function r69VoiceConcepts(){
    const names=[];
    const add=value=>{const n=String(value||'').trim();if(n.length>=5&&n.length<160&&!names.includes(n))names.push(n);};
    try{(window.App?.dbInfo?.db?.concepts||[]).forEach(c=>add(c?.name));}catch(_){}
    try{[...document.querySelectorAll('#conceptSelect option')].forEach(o=>o.value&&add(o.textContent));}catch(_){}
    for(const key of ['ldh_db','TallerFlowDB']){
      try{
        const item=JSON.parse(localStorage.getItem(key)||'null');
        const db=item?.db?.concepts?item.db:item;
        if(Array.isArray(db?.concepts))db.concepts.slice(0,700).forEach(c=>add(c?.name));
      }catch(_){}
    }
    const calc=r69RecentCalculation();
    if(calc)add(calc.last.concept);
    return names.slice(0,700);
  }
  function r69VoiceDistance(a,b){
    if(a===b)return 0;
    if(!a||!b)return Math.max(a.length,b.length);
    const v=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      let prev=v[0];v[0]=i;
      for(let j=1;j<=b.length;j++){
        const old=v[j];
        v[j]=Math.min(v[j]+1,v[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));
        prev=old;
      }
    }
    return v[b.length];
  }
  function r69VoiceCandidates(heard){
    const words=norm(heard).split(/\s+/).filter(w=>w.length>2);
    if(!words.length)return [];
    const candidates=r69VoiceConcepts().map(name=>{
      const tokens=norm(name).split(/\s+/).filter(w=>w.length>2);
      let exact=0,near=0;
      for(const token of tokens){
        if(words.includes(token)){exact++;continue;}
        if(words.some(w=>Math.min(w.length,token.length)>=4&&r69VoiceDistance(w,token)<=Math.min(2,Math.floor(token.length/3))))near++;
      }
      const score=exact*4+near*1.5-(tokens.length-exact-near)*0.25;
      return {name,score,exact,near};
    }).filter(v=>v.exact>=1&&v.score>=4);
    candidates.sort((a,b)=>b.score-a.score);
    return candidates.slice(0,12).map(x=>x.name);
  }

  // Fallback local: cuando hay UN concepto real inequívoco, reconstruir
  // la secuencia de palabras mal oídas sin alterar números ni demás condiciones.
  // El usuario sigue siendo quien confirma la corrección.
  function r69LocalCorrection(heard,concept){
    if(!concept||norm(heard).includes(norm(concept)))return '';
    const words=[...String(heard).matchAll(/\S+/g)].map(m=>({
      word:norm(m[0]),start:m.index,end:m.index+m[0].length,raw:m[0]
    }));
    const terms=norm(concept).split(/\s+/).filter(x=>x.length>2);
    const strongMatches=words.filter(w=>terms.includes(w.word)).length;
    const matches=[];
    for(let i=0;i<words.length;i++){
      const word=words[i].word;
      if(word.length<4)continue;
      const exact=terms.includes(word);
      const similar=terms.some(t=>!exact&&Math.min(t.length,word.length)>=4&&
        r69VoiceDistance(word,t)<=(strongMatches>=2&&t.length>=6?3:Math.min(2,Math.floor(t.length/3))));
      if(exact||similar)matches.push({i,exact});
    }
    if(matches.length<2||!matches.some(x=>x.exact))return '';
    // Los conceptos deben coincidir en un segmento concentrado de la frase.
    let best=[];
    for(let i=0;i<matches.length;i++){
      const group=matches.filter(m=>m.i>=matches[i].i&&m.i<=matches[i].i+terms.length+1);
      if(group.length>best.length)best=group;
    }
    if(best.length<2)return '';
    const first=words[best[0].i],last=words[best[best.length-1].i];
    if(/\d/.test(String(heard).slice(first.start,last.end)))return '';
    const punctuation=(last.raw.match(/[?!.;,]+$/)||[])[0]||'';
    const updated=String(heard).slice(0,first.start)+concept+punctuation+String(heard).slice(last.end);
    return norm(updated)===norm(heard)?'':updated.trim();
  }
  let voiceRevision=0;
  let voiceProposal='';
  function r69CancelVoice(){
    voiceRevision++;voiceProposal='';
    if(voiceReview)voiceReview.hidden=true;
    if(voiceSuggest)voiceSuggest.hidden=true;
    if(voiceDraft)voiceDraft.value='';
    if(micNote)micNote.textContent='Dictado cancelado · puedes volver a hablar';
  }
  function r69ShowVoice(heard){
    if(!voiceReview||!voiceDraft)return;
    voiceRevision++;voiceProposal='';
    voiceDraft.value=String(heard||'');
    voiceReview.hidden=false;
    if(voiceSuggest)voiceSuggest.hidden=true;
    const concepts=r69VoiceCandidates(heard);
    if(concepts.length===1){
      const local=r69LocalCorrection(heard,concepts[0]);
      if(local){
        voiceProposal=local;
        if(voiceSuggestedText)voiceSuggestedText.textContent='¿Querías decir «'+local+'»?';
        if(voiceSuggest)voiceSuggest.hidden=false;
      }
    }
    if(micNote)micNote.textContent='Revisa, corrige o pulsa × para cancelar';
    voiceDraft.focus();
    r69SuggestVoice(heard,voiceRevision).catch(e=>console.warn('[IA R69] Sugerencia no disponible',String(e).slice(0,100)));
  }
  async function r69SuggestVoice(heard,revision){
    const candidates=r69VoiceCandidates(heard);
    if(!candidates.length)return;
    const system=[
      'Comprueba si Whisper ha deformado el nombre de un concepto real de Gestión Taller.',
      'Puedes sugerir una correccion, pero NO puedes decidir ni ejecutar ninguna consulta.',
      'No adivines si no hay indicios claros. Mantén el significado y la estructura de la frase.',
      'Selecciona un concepto de CANDIDATOS solo si es claramente lo que intentaba decir.',
      'Reemplaza en la frase la secuencia mal transcrita por el nombre real del concepto.',
      'Conserva todas las cifras, medidas, referencias OT y el resto de condiciones.',
      'Devuelve SOLO JSON: {"concept":"nombre exacto candidato"|"",',
      '"suggestion":"frase completa corregida"|""}.',
      'Si no hay correccion suficientemente fiable, ambos campos seran vacios.',
      'CANDIDATOS='+JSON.stringify(candidates).slice(0,2500),
      'ULTIMO_CALCULO='+String(r69RecentCalculation()?.last?.concept||'').slice(0,120)
    ].join('\n');
    let parsed=null;
    try{parsed=r51Parse(await r51Model([{role:'system',content:system},
      {role:'user',content:String(heard).slice(0,550)}],440));}catch(_){return;}
    if(revision!==voiceRevision||!voiceReview||voiceReview.hidden||
      voiceDraft?.value!==String(heard))return;
    const concept=String(parsed?.concept||'').trim();
    const suggestion=String(parsed?.suggestion||'').trim();
    if(!candidates.includes(concept)||!suggestion||suggestion===String(heard).trim()||suggestion.length>650)return;
    const numbers=v=>[...String(v).matchAll(/\d+(?:[.,]\d+)*/g)].map(x=>x[0]).join('|');
    if(numbers(suggestion)!==numbers(heard))return;
    const expected=norm(concept).split(/\s+/).filter(x=>x.length>2);
    const actual=new Set(norm(suggestion).split(/\s+/));
    if(expected.filter(x=>actual.has(x)).length<Math.max(1,Math.ceil(expected.length*0.65)))return;
    voiceProposal=suggestion;
    if(voiceSuggestedText)voiceSuggestedText.textContent='¿Querías decir «'+suggestion+'»?';
    if(voiceSuggest)voiceSuggest.hidden=false;
  }
  if(voiceDraft)voiceDraft.addEventListener('input',()=>{
    voiceRevision++;voiceProposal='';
    if(voiceSuggest)voiceSuggest.hidden=true;
  });
  if(voiceCancel)voiceCancel.addEventListener('click',r69CancelVoice);
  if(voiceUse)voiceUse.addEventListener('click',()=>{
    if(voiceDraft&&voiceProposal){voiceDraft.value=voiceProposal;voiceRevision++;}
    voiceProposal='';
    if(voiceSuggest)voiceSuggest.hidden=true;
    voiceDraft?.focus();
  });
  if(voiceConfirm)voiceConfirm.addEventListener('click',()=>{
    if(state.busy||!voiceDraft)return;
    const value=String(voiceDraft.value||'').trim();
    if(!value)return;
    r69CancelVoice();
    send(value);
  });
  async function blobToBase64(blob){
    return await new Promise((resolve,reject)=>{
      const r=new FileReader();
      r.onload=()=>resolve(String(r.result).split(',')[1]||'');
      r.onerror=reject;
      r.readAsDataURL(blob);
    });
  }
  function voiceNorm(v){
    return text(v).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.]+/g,' ').replace(/\s+/g,' ').trim();
  }
  function looksLikeWhisperHallucination(v){
    const q=voiceNorm(v);
    if(!q)return true;
    const compact=q.replace(/[^a-z0-9]/g,'');
    if(compact.length<2)return true;
    const exact=['suscribete','suscribanse','suscribe','subscribe','subscribe now','music','musica','aplausos','applause','subtitulo','subtitulos','amara','amara.org','gracias por ver el video','gracias por ver este video'];
    if(exact.includes(q))return true;
    const one=q.split(/\s+/).filter(Boolean);
    if(one.length===1&&q.length<=3){
      const shortOk=new Set(['si','no','uno','dos','tres']);
      if(!shortOk.has(q))return true;
    }
    const patterns=[
      /^suscribete(?: al canal)?(?: por favor)?$/,
      /^suscribanse(?: al canal)?$/,
      /^gracias por ver(?: este| el)? video/,
      /^gracias por mirar/,
      /^thanks for watching/,
      /^thank you for watching/,
      /^subtitulos?(?: realizados?| aportados?| creados?)? por/,
      /^subtitulos? por la comunidad/,
      /^subtitulos? por/,
      /^subtitulado por/,
      /\bsubtitulos?\b/,
      /\bsuscrib(?:ete|irse|anse|e)\b/,
      /\bcanal de youtube\b/,
      /\bdale like\b/,
      /\bno olvides suscribirte\b/,
      /\bcomunidad de amara\b/,
      /\bamara(?:\.org)?\b/,
      /\bsubtitles? by\b/,
      /\bcaptions? by\b/,
      /\btranslation by\b/,
      /^(?:www\.|https?:)/
    ];
    return patterns.some(re=>re.test(q));
  }
  // R70: el servicio Whisper limita el prompt a 896 caracteres.
  // Reservamos margen y agregamos nombres completos sin truncar palabras.
  // Los conceptos se leen de los datos actuales, sin lista fija.
  function voicePrompt(){
    const MAX_PROMPT=760;
    const base='Español de España. Transcribe fielmente lo escuchado, sin interpretar ni responder. Respeta OT, cifras, medidas, RAL y nombres propios.';
    const extra=' SKLUM, WOODS, REYNOLDS, CREATE, Gestión Taller, preparación, fabricación, stock, pintura, pletina, galvanizado.';
    let prompt=base+extra;
    const recent=String(r69RecentCalculation()?.last?.concept||'').trim();
    const concepts=[recent,...r69VoiceConcepts()].filter((x,i,a)=>x&&a.indexOf(x)===i);
    const prefix=' Conceptos reales: ';
    for(const name of concepts){
      const candidate=String(name||'').trim();
      if(!candidate||candidate.length>120)continue;
      const next=(prompt.includes('Conceptos reales:')?', ':'')+candidate;
      if(prompt.length+prefix.length+next.length+1>MAX_PROMPT)break;
      if(!prompt.includes('Conceptos reales:'))prompt+=prefix+candidate;
      else prompt+=', '+candidate;
    }
    return prompt.slice(0,MAX_PROMPT);
  }
  function restoreOnlineStatus(){
    const model=text(state.health?.model||EXPECTED_MODEL).replace('openai/','');
    if(state.health?.hasKey)setStatus('IA central · '+model+' · en línea','ok');
  }
  async function startWalkie(){
    if(state.busy||state.recorder?.state==='recording')return;
    state.micReleaseRequested=false;
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
      addMessage('error','Este navegador no permite usar el micrófono aquí.');
      return;
    }
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}});
      state.stream=stream;
      state.chunks=[];
      const track=stream.getAudioTracks()[0];
      const micName=track?.label||'micrófono predeterminado';
      const mime=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':'audio/webm';

      // Misma lógica que la Informativa: realce digital para micrófonos con señal baja.
      let audioCtx=null,source=null,highPass=null,gainNode=null,compressor=null,destination=null,analyser=null,meterTimer=null;
      let maxRms=0,voicedFrames=0,frames=0;
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)throw new Error('Este navegador no dispone de AudioContext para amplificar el micrófono.');
      audioCtx=new AC();
      if(audioCtx.state==='suspended')await audioCtx.resume();
      source=audioCtx.createMediaStreamSource(stream);
      highPass=audioCtx.createBiquadFilter(); highPass.type='highpass'; highPass.frequency.value=85; highPass.Q.value=0.7;
      gainNode=audioCtx.createGain(); gainNode.gain.value=12.5;
      compressor=audioCtx.createDynamicsCompressor();
      compressor.threshold.value=-20; compressor.knee.value=12; compressor.ratio.value=8; compressor.attack.value=0.003; compressor.release.value=0.25;
      destination=audioCtx.createMediaStreamDestination();
      analyser=audioCtx.createAnalyser(); analyser.fftSize=1024; analyser.smoothingTimeConstant=0.12;
      source.connect(highPass); highPass.connect(gainNode); gainNode.connect(compressor); compressor.connect(destination); compressor.connect(analyser);

      const rec=new MediaRecorder(destination.stream,{mimeType:mime});
      state.recorder=rec;
      let recordingStartedAt=0;
      const data=new Float32Array(analyser.fftSize);
      meterTimer=setInterval(()=>{
        if(rec.state!=='recording')return;
        analyser.getFloatTimeDomainData(data);
        let sum=0;
        for(let i=0;i<data.length;i++)sum+=data[i]*data[i];
        const rms=Math.sqrt(sum/data.length);
        frames++; maxRms=Math.max(maxRms,rms);
        if(rms>=0.010)voicedFrames++;
        const pct=Math.min(100,Math.max(0,Math.round(rms*900)));
        if(micNote)micNote.textContent='Escuchando · nivel '+pct+'% · suelta al terminar';
      },100);

      rec.ondataavailable=e=>{if(e.data&&e.data.size)state.chunks.push(e.data);};
      rec.onstop=async()=>{
        clearTimeout(state.micTimer);
        if(meterTimer)clearInterval(meterTimer);
        mic.classList.remove('recording');
        mic.textContent='🎙 Mantén pulsado';
        try{source?.disconnect();highPass?.disconnect();gainNode?.disconnect();compressor?.disconnect();analyser?.disconnect();destination?.disconnect();}catch(_){}
        stream.getTracks().forEach(t=>t.stop());
        try{destination?.stream?.getTracks?.().forEach(t=>t.stop());}catch(_){}
        try{await audioCtx?.close();}catch(_){}
        state.stream=null;
        state.recorder=null;
        const blob=new Blob(state.chunks,{type:mime});
        const heldMs=recordingStartedAt?Math.max(0,performance.now()-recordingStartedAt):0;
        const voiceRatio=frames?voicedFrames/frames:0;
        if(!blob.size){if(micNote)micNote.textContent='No se ha grabado audio.';restoreOnlineStatus();return;}
        if(heldMs<700){
          if(micNote)micNote.textContent='Pulsación demasiado corta. Mantén pulsado mientras hablas.';
          restoreOnlineStatus();
          return;
        }
        if(maxRms<0.006||(frames>=3&&voicedFrames<3)||(frames>=6&&voiceRatio<0.12)){
          if(micNote)micNote.textContent='No he detectado voz suficiente. No se ha enviado nada.';
          restoreOnlineStatus();
          return;
        }
        try{
          setBusy(true,'IA central · transcribiendo voz…');
          if(micNote)micNote.textContent='Whisper Large V3 · transcribiendo…';
          const b64=await blobToBase64(blob);
          const tr=await bridge('/transcribe',{audioBase64:b64,mimeType:mime,prompt:voicePrompt(),temperature:0});
          const spoken=text(tr?.text).trim();
          setBusy(false);
          if(!spoken||looksLikeWhisperHallucination(spoken)||/^(https?:\/\/|www\.)/i.test(spoken)){
            input.value='';
            if(micNote)micNote.textContent='No he reconocido una frase fiable. Vuelve a intentarlo.';
            restoreOnlineStatus();
            return;
          }
          // No se envia hasta que el usuario confirme o edite el dictado.
          input.value='';
          const answer=norm(spoken);
          if(voiceReview&&!voiceReview.hidden&&voiceProposal&&voiceSuggest&&!voiceSuggest.hidden){
            if(/^(?:si|claro|correcto|exacto|afirmativo|eso es)(?:\b|$)/.test(answer)){
              const approved=voiceProposal;
              r69CancelVoice();
              await send(approved);
              restoreOnlineStatus();
              return;
            }
            if(/^(?:no|negativo|incorrecto)(?:\b|$)/.test(answer)){
              voiceProposal='';voiceRevision++;
              voiceSuggest.hidden=true;
              if(micNote)micNote.textContent='Corrección descartada; puedes repetir la frase o editarla';
              restoreOnlineStatus();
              return;
            }
          }
          r69ShowVoice(spoken);
          restoreOnlineStatus();
        }catch(e){
          setBusy(false);
          const vmsg=text(e?.message||e);
          if(e?.status===429||/429|rate.?limit|too many|cuota|resource exhausted|tokens per/i.test(vmsg)){
            const details=e?.details||{};
            const retryRaw=text(details?.rateLimit?.retryAfter);
            const retryNumeric=Number(retryRaw);
            const retryMs=Number.isFinite(retryNumeric)&&retryNumeric>0?Math.max(500,retryNumeric*1000):groqRetryDelayMs((details?.providerMessage||'')+' '+retryRaw+' '+vmsg);
            state.groqCooldownUntil=Date.now()+retryMs;
            const secs=Math.max(1,Math.ceil(retryMs/1000));
            addMessage('error','Whisper/Groq está temporalmente limitado. Reintenta en ~'+secs+'s.');
            if(micNote)micNote.textContent='Cuota temporalmente limitada · espera '+secs+'s';
          }else{
            addMessage('error','Error de voz: '+vmsg);
            if(micNote)micNote.textContent='Error de voz. Vuelve a intentarlo.';
          }
          restoreOnlineStatus();
        }
      };

      recordingStartedAt=performance.now();
      rec.start();
      mic.classList.add('recording');
      mic.textContent='🎙 Suelta para enviar';
      if(micNote)micNote.textContent='Escuchando · '+micName+' · suelta cuando termines';
      setStatus('Voz · escuchando…','busy');
      if(state.micReleaseRequested||!state.micHold){
        setTimeout(()=>{try{if(rec.state==='recording')rec.stop();}catch(_){}},0);
      }
      clearTimeout(state.micTimer);
      state.micTimer=null;
    }catch(e){
      try{state.stream?.getTracks?.().forEach(t=>t.stop());}catch(_){}
      state.stream=null;
      state.recorder=null;
      mic.classList.remove('recording');
      mic.textContent='🎙 Mantén pulsado';
      addMessage('error','No puedo capturar el micrófono: '+text(e?.message||e));
      if(micNote)micNote.textContent='Revisa el permiso del micrófono en Chrome.';
      restoreOnlineStatus();
    }
  }

  if(mic){
    const beginHoldToTalk=e=>{
      if(state.busy||state.micHold)return;
      e?.preventDefault?.();
      state.micHold=true;
      state.micReleaseRequested=false;
      try{if(e?.pointerId!=null)mic.setPointerCapture(e.pointerId);}catch(_){}
      startWalkie();
    };
    const endHoldToTalk=e=>{
      if(!state.micHold&&!state.recorder)return;
      e?.preventDefault?.();
      state.micHold=false;
      state.micReleaseRequested=true;
      try{if(state.recorder?.state==='recording')state.recorder.stop();}catch(_){}
    };
    mic.onclick=e=>e.preventDefault();
    mic.oncontextmenu=e=>e.preventDefault();
    mic.addEventListener('pointerdown',beginHoldToTalk);
    mic.addEventListener('pointerup',endHoldToTalk);
    mic.addEventListener('pointercancel',e=>e?.preventDefault?.());
    window.addEventListener('pointerup',endHoldToTalk);
    window.addEventListener('blur',()=>{if(state.micHold||state.recorder?.state==='recording')endHoldToTalk();});
  }

  restoreConversation();
  refreshHealth();
  r64Resume();
})();
