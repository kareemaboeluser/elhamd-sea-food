(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sticky action bar ------------------------------------------------------ */
  var orderbar = document.getElementById('orderbar');
  var hero = document.querySelector('.hero');
  function onScroll() {
    if (!orderbar || !hero) return;
    orderbar.classList.toggle('is-visible', (window.scrollY || 0) > hero.offsetHeight * 0.65);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* drawer (system component: .drawer[data-open]) --------------------------- */
  var drawer = document.getElementById('drawer');
  var toggle = document.getElementById('navToggle');
  var closeBtn = document.getElementById('drawerClose');
  function setDrawer(open) {
    if (!drawer || !toggle) return;
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var a = drawer.querySelector('a, button'); if (a) a.focus(); }
    else toggle.focus();
  }
  if (toggle) toggle.addEventListener('click', function () {
    setDrawer(drawer.getAttribute('data-open') !== 'true');
  });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') setDrawer(false);
    });
  }

  /* menu tabs ------------------------------------------------------------- */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = [].slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = [].slice.call(document.querySelectorAll('[role="tabpanel"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      var id = tab.getAttribute('aria-controls');
      panels.forEach(function (p) {
        var on = p.id === id;
        p.hidden = !on;
        if (on) {
          p.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
        }
      });
      if (focus) tab.focus();
      var bar = tablist.getBoundingClientRect(), r = tab.getBoundingClientRect();
      if (r.left < bar.left || r.right > bar.right) {
        tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    select(tabs[0]);
  }

  /* hero parallax (small, one layer) --------------------------------------- */
  var heroImg = document.querySelector('.hero__main img');
  if (heroImg && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY || 0, 600);
        heroImg.style.transform = 'translate3d(0,' + (y * 0.05).toFixed(1) + 'px,0) scale(1.06)';
        ticking = false;
      });
    }, { passive: true });
  }
})();
