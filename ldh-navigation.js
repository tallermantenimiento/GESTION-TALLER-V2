(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const menu = new URL('index.html', root);
  const modulePath = new URL('modulos/', root).pathname;
  const returnLabel = 'Volver al menú LDH';

  function isMenu(value) {
    if (!value) return false;
    try {
      const url = new URL(value, document.baseURI);
      return url.origin === root.origin && (url.pathname === root.pathname || url.pathname === menu.pathname);
    } catch {
      return false;
    }
  }

  // R2: window controls belong to LDH, not the applications.
  const shell = new URL('ldh-module-window.html?v=5', root);
  const externalApps = [
    new URL('https://romanfreebiker.github.io/nexo/'),
    new URL('https://romanfreebiker.github.io/fusion-vr-studio/kubika/'),
    new URL('https://tallermantenimiento.github.io/control-vehiculos/'),
    new URL('https://tallermantenimiento.github.io/compras-mantenimiento-app/')
  ];
  function moduleUrl(value) {
    try {
      const u = new URL(value, document.baseURI);
      if (u.protocol !== 'https:' && u.origin !== root.origin) return null;
      if (u.username || u.password) return null;
      if (u.origin === root.origin && (
        u.pathname.startsWith(modulePath) ||
        u.pathname.startsWith(new URL('programas_direccion/', root).pathname)
      ) && /\.html$/i.test(u.pathname)) return u;
      if (externalApps.some(a => u.origin === a.origin &&
        (u.pathname === a.pathname.slice(0,-1) || u.pathname.startsWith(a.pathname)))) return u;
      return null;
    } catch { return null; }
  }

  // R4: each explicit opening of a local LDH module requests fresh HTML.
  // Never reload an active module or change credentials, storage or external URLs.
  function freshLocalModule(url, stamp=Date.now()) {
    const u=new URL(url.href);
    if(u.origin===root.origin && (u.pathname.startsWith(modulePath) ||
       u.pathname.startsWith(new URL('programas_direccion/',root).pathname)) &&
       /\.html$/i.test(u.pathname)) u.searchParams.set('_ldhrev',String(stamp));
    else if(externalApps.some(a=>u.origin===a.origin&&(u.pathname===a.pathname.slice(0,-1)||u.pathname.startsWith(a.pathname)))) u.searchParams.set('_ldhrev',String(stamp));
    return u;
  }

  if (isMenu(location.href) && window.top === window) {
    const launched = new Map();
    window.addEventListener('message', event => {
      if (event.origin !== root.origin || event.data?.type !== 'LDH_WINDOW_READY_V2') return;
      const item = launched.get(event.source);
      if (!item || event.source.closed || !isMenu(location.href)) return;
      event.source.postMessage({type:'LDH_WINDOW_INIT_V2', url:item.url, title:item.title}, root.origin);
    });
    function openModule(link, url) {
      for (const w of launched.keys()) if (w.closed) launched.delete(w);
      const title = link.querySelector('h4')?.textContent?.trim() ||
        link.getAttribute('aria-label') || link.textContent.trim().replace(/↕/g,'') || 'Módulo LDH';
      const child = window.open(shell.href, '_blank', 'popup=yes,width='+Math.max(800,screen.availWidth)+',height='+Math.max(600,screen.availHeight)+',left=0,top=0');
      if (!child) {
        alert('Chrome ha bloqueado la ventana del módulo. Permite ventanas emergentes para LDH y vuelve a abrirlo.');
        return;
      }
      launched.set(child, {url:freshLocalModule(url).href, title:title.slice(0,100)});
      try { child.focus(); } catch {}
    }
    document.addEventListener('click', event => {
      const link = event.target.closest?.('main a.card[href], #quickNav a[href]');
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          link.__ldhWasDragging || link.classList.contains('ldh-dragging')) return;
      const url = moduleUrl(link.href);
      if (!url) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openModule(link,url);
    },true);
    return;
  }

  if (location.origin === shell.origin && location.pathname === shell.pathname) {
    const back = document.getElementById('ldh-back');
    const close = document.getElementById('ldh-close');
    const full = document.getElementById('ldh-full');
    const separate = document.getElementById('ldh-separate');
    const status = document.getElementById('ldh-status');
    const title = document.getElementById('ldh-title');
    const frame = document.getElementById('ldh-frame');
    const toolbar = document.getElementById('ldh-toolbar');
    const opener = window.opener;
    let initialized = false;
    let closing = false;
    let readyTimer;
    let observer;
    function exitModule(returnToOriginal) {
      if (closing) return;
      closing = true;
      if (returnToOriginal && opener && !opener.closed) {
        try { opener.focus(); } catch {}
      }
      window.close();
      // If the browser declines closing, do not navigate to a second LDH.
      setTimeout(() => {
        frame.src='about:blank'; frame.hidden=true; toolbar.hidden=true;
        status.hidden=false; status.textContent='Módulo cerrado. Puedes cerrar esta ventana con la X del navegador.';
      },150);
    }
    function syncFullscreen() {
      const active = Boolean(document.fullscreenElement);
      full.textContent=active?'Salir de pantalla completa':'Pantalla completa';
      full.setAttribute('aria-pressed',String(active));
      separate.hidden=active;
    }
    async function enterFullscreen() {
      if (document.fullscreenElement) return;
      try {
        if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) return;
        await document.documentElement.requestFullscreen();
      } catch { /* Chrome may require a gesture in this window. */ }
      syncFullscreen();
    }
    back.onclick=()=>exitModule(true);
    close.onclick=()=>exitModule(false);
    full.onclick=async()=>{
      if (document.fullscreenElement) {
        try { await document.exitFullscreen(); } catch {}
      } else await enterFullscreen();
      syncFullscreen();
    };
    separate.onclick=()=>window.open(menu.href,'_blank','noopener,noreferrer');
    document.addEventListener('fullscreenchange',syncFullscreen);
    syncFullscreen();
    // Legacy buttons inside local modules must not create another LDH.
    const handler = /(?:\b(?:volverMenu|LDH_prepVolverMenu|volverIndex)\s*\(|['"](?:\.\.\/)?index\.html(?:[#?][^'"]*)?['"])/;
    function oldReturn(element, doc) {
      if (element.matches('a[href]')) {
        try { return isMenu(new URL(element.getAttribute('href'), doc.baseURI).href); } catch { return false; }
      }
      if (element.matches('button[onclick]') && handler.test(element.getAttribute('onclick')||'')) {
        const code=element.getAttribute('onclick')||'';
        return /\.\.\/index\.html|volverMenu\s*\(|LDH_prepVolverMenu\s*\(|volverIndex\s*\(/.test(code);
      }
      return /^(?:[←‹]\s*)?volver al men[uú] ldh$/i.test(element.textContent.trim());
    }
    function protectFrame() {
      let doc;
      try {
        const current = frame.contentWindow.location.href;
        if (isMenu(current)) { exitModule(true); return; }
        doc=frame.contentDocument;
      } catch { return; } // Cross-origin applications remain untouched.
      if (!doc?.documentElement || doc.URL==='about:blank') return;
      if (observer) observer.disconnect();
      const selector='a[href],button,[role="button"]';
      function hideOldReturns() {
        doc.querySelectorAll(selector).forEach(el=>{
          if(oldReturn(el,doc)) {
            el.setAttribute('data-ldh-shell-hidden','');
          } else if(el.hasAttribute('data-ldh-shell-hidden')) {
            el.removeAttribute('data-ldh-shell-hidden');
          }
        });
      }
      const css=doc.createElement('style');
      css.textContent='[data-ldh-shell-hidden]{display:none!important}';
      doc.head?.append(css);
      doc.addEventListener('click',event=>{
        const el=event.target.closest?.(selector);
        if(el && oldReturn(el,doc)) {
          event.preventDefault(); event.stopImmediatePropagation(); exitModule(true);
        }
      },true);
      hideOldReturns();
      observer=new MutationObserver(hideOldReturns);
      observer.observe(doc.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href','onclick']});
    }
    frame.addEventListener('load',protectFrame);
    window.addEventListener('message',event=>{
      if(initialized || !opener || event.source!==opener || event.origin!==root.origin ||
        event.data?.type!=='LDH_WINDOW_INIT_V2') return;
      const url=moduleUrl(event.data.url);
      if (!url) return;
      initialized=true;
      clearInterval(readyTimer);
      title.textContent=String(event.data.title||'Módulo LDH');
      document.title=title.textContent+' · LDH';
      status.hidden=true; toolbar.hidden=false; frame.hidden=false;
      frame.src=freshLocalModule(url).href;
      enterFullscreen();
    });
    if (opener && !opener.closed) {
      const ready=()=>{try{opener.postMessage({type:'LDH_WINDOW_READY_V2'},root.origin)}catch{}};
      ready(); readyTimer=setInterval(ready,350);
      setTimeout(()=>{if(!initialized){clearInterval(readyTimer);status.textContent='No hay una apertura activa desde LDH. Cierra esta ventana y abre el módulo desde tu Central.';}},7000);
    } else {
      status.textContent='Esta ventana solo se habilita cuando se abre un módulo desde LDH.';
    }
    return;
  }

  if (!location.pathname.startsWith(modulePath)) return;
  const fromMenu = isMenu(document.referrer);
  const standaloneConfig = window.top === window && location.pathname === modulePath + 'configuracion.html';
  if (fromMenu) document.documentElement.classList.add('ldh-from-menu');

  const style = document.createElement('style');
  style.textContent = `
    [data-ldh-menu-hidden] { display: none !important; }
    .ldh-module-nav { display: flex; padding: 8px 14px; background: #101b28; }
    .ldh-module-return {
      display: inline-flex; align-items: center; min-height: 36px; box-sizing: border-box;
      padding: 6px 12px; border: 1px solid #53667c; border-radius: 8px;
      background: #18283a; color: #f0f5fa; text-decoration: none;
      font: 650 13px/1.2 system-ui, sans-serif; white-space: nowrap;
    }
    .ldh-module-return:focus-visible { outline: 2px solid #a6d9fc; outline-offset: 3px; }
    @media print { .ldh-module-nav, .ldh-module-return { display: none !important; } }
  `;
  document.head.append(style);

  const candidates = 'a[href], button[onclick]';
  const menuHandler = /(?:\b(?:volverMenu|LDH_prepVolverMenu|volverIndex)\s*\(|['"]\.\.\/index\.html(?:[#?][^'"]*)?['"])/;
  function updateMenuLinks(node) {
    if (node.nodeType !== 1) return;
    function update(link) {
      const href = link.getAttribute('href');
      if (href ? isMenu(href) : menuHandler.test(link.getAttribute('onclick') || '')) {
        // Fusion opens Configuración in its own tab without an LDH referrer.
        // Keep the module's own top-bar return link available in that tab.
        if (fromMenu || (standaloneConfig && link.closest('.ldh-module-topbar'))) {
          link.removeAttribute('data-ldh-menu-hidden');
          if (link.textContent.trim() !== returnLabel) link.textContent = returnLabel;
        } else {
          link.setAttribute('data-ldh-menu-hidden', '');
        }
      }
    }
    if (node.matches(candidates)) update(node);
    node.querySelectorAll(candidates).forEach(update);
  }
  updateMenuLinks(document.documentElement);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(updateMenuLinks)))
    .observe(document.documentElement, { childList: true, subtree: true });
  if (!fromMenu) return;

  const placements = {
    'pedido_material.html': '.shell',
    'eskala.html': 'body',
    'stock_informativo_compras.html': 'body',
    'terminal_cabina_pintura.html': '.header-right',
    'terminal_corte_hierro.html': '.tinyBtns',
    'terminal_ferreteria.html': '.tinyBtns',
  };
  const selector = placements[location.pathname.slice(modulePath.length)];
  if (!selector) return;

  function insertMenuLink() {
    const host = document.querySelector(selector);
    if (!host) return;
    const link = document.createElement('a');
    link.href = menu.href;
    link.className = 'ldh-module-return';
    link.textContent = returnLabel;
    if (selector === '.header-right' || selector === '.tinyBtns') {
      host.prepend(link);
      return;
    }
    const nav = document.createElement('nav');
    nav.className = 'ldh-module-nav';
    nav.setAttribute('aria-label', 'Navegación LDH');
    nav.append(link);
    host.prepend(nav);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertMenuLink, { once: true });
  } else {
    insertMenuLink();
  }
})();
