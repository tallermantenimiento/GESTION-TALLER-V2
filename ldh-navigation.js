(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const menu = new URL('index.html', root);
  const modulePath = new URL('modulos/', root).pathname;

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
    document.addEventListener('click', event => {
      const link = event.target.closest?.('main a.card[href], #quickNav a[href]');
      if (!link || link.origin !== root.origin || !link.pathname.startsWith(modulePath)) return;
      link.relList.remove('noreferrer');
      link.referrerPolicy = 'same-origin';
      const sameWindow = !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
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

  if (!fromMenu) {
    const candidates = 'a[href], button[onclick]';
    const menuHandler = /(?:\b(?:volverMenu|LDH_prepVolverMenu|volverIndex)\s*\(|['"]\.\.\/index\.html(?:[#?][^'"]*)?['"])/;
    function hideMenuLinks(node) {
      if (node.nodeType !== 1) return;
      function hide(link) {
        const href = link.getAttribute('href');
        if (href ? isMenu(href) : menuHandler.test(link.getAttribute('onclick') || '')) {
          link.setAttribute('data-ldh-menu-hidden', '');
        }
      }
      if (node.matches(candidates)) hide(node);
      node.querySelectorAll(candidates).forEach(hide);
    }
    hideMenuLinks(document.documentElement);
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(hideMenuLinks)))
      .observe(document.documentElement, { childList: true, subtree: true });
    return;
  }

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
    link.textContent = 'Volver al menú LDH';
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
