(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const menu = new URL('index.html', root);
  const modulePath = new URL('modulos/', root).pathname;
  const nexo = new URL('https://romanfreebiker.github.io/nexo/');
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

  if (isMenu(location.href)) {
    let activeNexo;
    function openNexo(trigger) {
      if (activeNexo) return;
      const style = document.createElement('style');
      style.textContent = `
        html.ldh-embedded-nexo { overflow: hidden; }
        .ldh-nexo-window {
          position: fixed; inset: 0; z-index: 2147483647;
          display: grid; grid-template-rows: auto minmax(0,1fr);
          width: 100%; height: 100%; color: #f0f5fa; background: #101820;
        }
        .ldh-nexo-toolbar { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 14px; align-items: center; }
        .ldh-nexo-toolbar :is(button,a) {
          display: inline-flex; align-items: center; min-height: 36px; box-sizing: border-box;
          padding: 6px 12px; border: 1px solid #53667c; border-radius: 8px;
          background: #18283a; color: #f0f5fa; text-decoration: none; cursor: pointer;
          font: 650 13px/1.2 system-ui, sans-serif;
        }
        .ldh-nexo-toolbar :is(button,a):focus-visible { outline: 2px solid #a6d9fc; outline-offset: 3px; }
        .ldh-nexo-window iframe { display: block; width: 100%; height: 100%; border: 0; }
      `;
      const panel = document.createElement('section');
      panel.className = 'ldh-nexo-window';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'true');
      panel.setAttribute('aria-label', 'NEXO');
      const toolbar = document.createElement('nav');
      toolbar.className = 'ldh-nexo-toolbar';
      toolbar.setAttribute('aria-label', 'Navegación de NEXO');
      const back = document.createElement('button');
      back.type = 'button';
      back.textContent = returnLabel;
      const standalone = document.createElement('a');
      standalone.href = nexo.href;
      standalone.target = '_blank';
      standalone.rel = 'noopener noreferrer';
      standalone.textContent = 'Abrir NEXO aparte';
      const frame = document.createElement('iframe');
      frame.src = nexo.href;
      frame.title = 'Central de NEXO';
      frame.allow = 'fullscreen; clipboard-write';
      frame.referrerPolicy = 'origin';
      toolbar.append(back, standalone);
      panel.append(toolbar, frame);
      const background = Array.from(document.body.children).filter(element => !element.inert);
      background.forEach(element => { element.inert = true; });
      document.head.append(style);
      document.body.append(panel);
      document.documentElement.classList.add('ldh-embedded-nexo');
      activeNexo = panel;
      back.onclick = () => {
        panel.remove();
        style.remove();
        background.forEach(element => { element.inert = false; });
        document.documentElement.classList.remove('ldh-embedded-nexo');
        activeNexo = null;
        trigger.focus();
      };
      back.focus();
      if (!document.fullscreenElement && document.fullscreenEnabled && panel.requestFullscreen) {
        panel.requestFullscreen().catch(() => {});
      }
    }

    document.addEventListener('click', event => {
      const link = event.target.closest?.('main a.card[href], #quickNav a[href]');
      if (!link || event.defaultPrevented) return;
      const sameWindow = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
      if (sameWindow && link.origin === nexo.origin && link.pathname === nexo.pathname) {
        event.preventDefault();
        openNexo(link);
        return;
      }
      if (link.origin !== root.origin || !link.pathname.startsWith(modulePath)) return;
      link.relList.remove('noreferrer');
      link.referrerPolicy = 'same-origin';
      if (sameWindow && matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) {
        link.target = '_self';
      }
    }, true);
    return;
  }

  if (!location.pathname.startsWith(modulePath)) return;
  const fromMenu = isMenu(document.referrer);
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
        if (fromMenu) {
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
