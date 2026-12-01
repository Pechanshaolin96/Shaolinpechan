/**
 * assets/js/nav.js - Menús desplegables y menú móvil (rediseño, etapa 1)
 * Abre con clic o pasando el mouse; cierra con Escape, clic afuera o al hacer scroll.
 */
(function () {
  var header = document.getElementById('site-header');
  if (!header) return;

  var triggers = Array.prototype.slice.call(header.querySelectorAll('.pc-trigger'));
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hoverTimer = null;

  function panelOf(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }

  function closeAll(except) {
    triggers.forEach(function (b) {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      var p = panelOf(b); if (p) p.hidden = true;
    });
    header.classList.toggle('pc-open', !!except);
  }

  function open(btn) {
    closeAll(btn);
    btn.setAttribute('aria-expanded', 'true');
    var p = panelOf(btn); if (p) p.hidden = false;
    header.classList.add('pc-open');
  }

  triggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-expanded') === 'true') closeAll(); else open(btn);
    });
    if (canHover) {
      btn.addEventListener('mouseenter', function () {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { open(btn); }, 90);
      });
    }
  });

  if (canHover) {
    header.addEventListener('mouseleave', function () {
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { closeAll(); }, 220);
    });
    header.addEventListener('mouseenter', function () { clearTimeout(hoverTimer); });
  }

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) closeAll();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openBtn = triggers.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (openBtn) { closeAll(); openBtn.focus(); }
    if (drawer && !drawer.hidden) closeDrawer();
  });

  window.addEventListener('scroll', function () {
    if (header.classList.contains('pc-open') && window.scrollY > 120) closeAll();
  }, { passive: true });

  /* Menú móvil */
  var drawer = document.getElementById('pc-drawer');
  var burger = header.querySelector('.pc-burger');
  var closeBtn = drawer ? drawer.querySelector('.pc-close') : null;

  function openDrawer() {
    drawer.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('pc-drawer-open');
    requestAnimationFrame(function () { drawer.classList.add('pc-drawer-on'); });
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    drawer.classList.remove('pc-drawer-on');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.body.classList.remove('pc-drawer-open');
    setTimeout(function () { drawer.hidden = true; }, 200);
    burger.focus();
  }
  if (drawer && burger) {
    burger.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    Array.prototype.forEach.call(drawer.querySelectorAll('.pc-acc'), function (b) {
      b.addEventListener('click', function () {
        var list = document.getElementById(b.getAttribute('aria-controls'));
        var isOpen = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        if (list) list.hidden = isOpen;
      });
    });
  }
})();

/* Árbol de linaje: al elegir un maestro, mostrar su historia si quedó fuera de la vista */
(function () {
  var panels = document.querySelector('.lin2-panels');
  if (!panels) return;
  document.querySelectorAll('.lin2 .tree-node-master').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTimeout(function () {
        var r = panels.getBoundingClientRect();
        if (r.top > window.innerHeight - 120 || r.bottom < 0) {
          var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          panels.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
      }, 30);
    });
  });
})();
